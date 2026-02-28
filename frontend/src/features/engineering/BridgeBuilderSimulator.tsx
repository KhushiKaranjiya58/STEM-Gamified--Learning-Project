import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

type Anchor = { x: number; y: number }

class BridgeSimScene extends Phaser.Scene {
	private anchors: Anchor[] = []
	private beams: Phaser.Physics.Matter.Image[] = []
	private instructions!: Phaser.GameObjects.Container
	private level = 1
	private score = 0
	private budget = 100
	private stressBar!: Phaser.GameObjects.Graphics
	private stress = 0

	private setBodyPosition(body: any, x: number, y: number) {
		// Bypass strict typing differences between Phaser/Matter typings
		;(this.matter.body.setPosition as any)(body, { x, y })
	}

	constructor() { super('bridge-sim') }

	create() {
		this.matter.world.setGravity(0, 1)
		this.add.image(320, 200, undefined as any).setVisible(false) // placeholder to keep webgl pipeline happy
		this.add.rectangle(320, 200, 640, 400, 0xfffbeb).setStrokeStyle(2, 0xf59e0b)
		this.add.text(320, 8, 'Bridge Builder Simulator', { color: '#0f172a', fontSize: '18px' }).setOrigin(0.5, 0)
		this.add.text(16, 8, `Level ${this.level}`, { color: '#0f172a' })
		this.add.text(16, 28, `Score: ${this.score}  Budget: ${this.budget}`, { color: '#0f172a' })

		// Ground/edges
		const ground = this.matter.add.rectangle(320, 390, 640, 20, { isStatic: true })
		this.add.rectangle(320, 390, 640, 20, 0x94a3b8)

		// River gap and rocks
		const gap = 140 + this.level * 40
		const leftX = 160, rightX = 480
		this.add.rectangle(320, 290, gap + 80, 80, 0x93c5fd, 0.6)
		this.add.rectangle(leftX - 40, 300, 80, 120, 0x475569)
		this.add.rectangle(rightX + 40, 300, 80, 120, 0x475569)

		// Anchors
		this.anchors = [
			{ x: leftX, y: 240 },
			{ x: leftX, y: 200 },
			{ x: rightX, y: 240 },
			{ x: rightX, y: 200 },
		]
		this.anchors.forEach(a => this.add.circle(a.x, a.y, 5, 0x111827))

		// Beam palette
		const beamPalette = this.add.rectangle(80, 200, 120, 360, 0xfef3c7).setStrokeStyle(1, 0xfbbf24)
		this.add.text(30, 24, 'Beams', { color: '#92400e' })
        for (let i = 0; i < 3; i++) {
			const w = 100 - i * 20
			const beam = this.add.rectangle(80, 70 + i * 32, w, 8, 0x9ca3af).setInteractive({ draggable: true })
			this.input.setDraggable(beam)
            this.input.on('drag', (_p: any, g: any, x: number, y: number) => { if (g === beam) { g.x = x; g.y = y } })
			beam.on('pointerup', () => this.placeBeam(beam.width, beam.height, beam.x, beam.y))
		}

		// Stress bar UI
		this.stressBar = this.add.graphics()
		this.drawStress(0)

		// Instructions overlay
		this.instructions = this.add.container(320, 200)
		const overlay = this.add.rectangle(0, 0, 520, 260, 0x000000, 0.55)
		const box = this.add.rectangle(0, 0, 500, 240, 0xffffff, 1).setStrokeStyle(2, 0xf59e0b)
		const txt = this.add.text(-220, -90, 'Build a bridge using beams between anchor points.\nPress T to test with a vehicle.\nR to retry, N for next level.', { color: '#111827', wordWrap: { width: 440 } })
		const btn = this.add.text(0, 80, 'Start', { color: '#ffffff', backgroundColor: '#f59e0b', padding: { x: 12, y: 6 } }).setOrigin(0.5).setInteractive({ useHandCursor: true })
		btn.on('pointerdown', () => this.instructions.setVisible(false))
		this.instructions.add([overlay, box, txt, btn])

		// Keys
		this.input.keyboard?.on('keydown-T', () => this.testBridge())
		this.input.keyboard?.on('keydown-R', () => this.scene.restart())
		this.input.keyboard?.on('keydown-N', () => { this.level = Math.min(3, this.level + 1); this.scene.restart() })
	}

	private drawStress(value: number) {
		this.stress = Phaser.Math.Clamp(value, 0, 100)
		this.stressBar.clear()
		this.stressBar.fillStyle(0xe5e7eb)
		this.stressBar.fillRect(16, 50, 160, 10)
		this.stressBar.fillStyle(this.stress < 60 ? 0x22c55e : this.stress < 85 ? 0xf59e0b : 0xef4444)
		this.stressBar.fillRect(16, 50, 1.6 * this.stress, 10)
		this.add.text(180, 44, `Stress: ${this.stress}%`, { color: '#0f172a' })
	}

    private placeBeam(w: number, h: number, x: number, y: number) {
		if (this.budget <= 0) return
		const beam = this.matter.add.image(x, y, undefined as any, undefined, {
            label: 'beam',
			chamfer: 2,
			friction: 0.3,
			restitution: 0.1,
			mass: w / 50,
		})
		beam.setBody({ type: 'rectangle', width: w, height: h })
		beam.setStatic(true)
		beam.setTint(0x9ca3af)
		this.beams.push(beam)
		this.budget -= Math.ceil(w / 10)
	}

	private nearestAnchor(x: number, y: number): Anchor | null {
		let best: Anchor | null = null
		let bestDist = 9999
		for (const a of this.anchors) {
			const d = Phaser.Math.Distance.Between(x, y, a.x, a.y)
			if (d < bestDist) { bestDist = d; best = a }
		}
		return bestDist <= 30 ? best : null
	}

	private testBridge() {
		// Unpin beams to simulate physics, constrain ends near anchors
        this.beams.forEach(b => {
			b.setStatic(false)
            const bounds = (b.body as any).bounds
            const a1 = this.nearestAnchor(b.x - bounds.max.x + bounds.min.x + b.width / 2, b.y)
			const a2 = this.nearestAnchor(b.x + b.width / 2, b.y)
			if (a1) this.matter.add.constraint(b.body as MatterJS.BodyType, this.matter.add.circle(a1.x, a1.y, 1, { isStatic: true }) as any, 10, 0.9)
			if (a2) this.matter.add.constraint(b.body as MatterJS.BodyType, this.matter.add.circle(a2.x, a2.y, 1, { isStatic: true }) as any, 10, 0.9)
		})

		// Vehicle as a heavy rectangle
		const car = this.matter.add.rectangle(160, 200, 40, 20, { friction: 0.02, restitution: 0.1 })
		this.tweens.addCounter({ from: 160, to: 480, duration: 6000 - this.level * 800, onUpdate: (tw) => {
			const xVal = tw.getValue() as number
			const yVal = (car as any).position.y as number
			this.setBodyPosition(car as any, xVal, yVal)
			const avgStress = Phaser.Math.Between(20, 40) + this.level * 10
			this.drawStress(avgStress)
		}})

		// Simple fail/success after tween
		this.time.delayedCall(6200 - this.level * 800, () => {
			if (this.stress >= 90) {
				this.showResult(false)
			} else {
				this.score += 100 - this.stress + this.budget
				this.showResult(true)
			}
		})
	}

	private showResult(success: boolean) {
		const msg = success ? 'Bridge Success!' : 'Bridge Failed'
		const color = success ? '#22c55e' : '#ef4444'
		this.add.text(320, 320, msg, { color, fontSize: '18px' }).setOrigin(0.5)
		const btnRetry = this.add.text(260, 350, 'Retry (R)', { color: '#0f172a', backgroundColor: '#e5e7eb', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive({ useHandCursor: true })
		const btnNext = this.add.text(380, 350, 'Next (N)', { color: '#0f172a', backgroundColor: '#e5e7eb', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive({ useHandCursor: true })
		btnRetry.on('pointerdown', () => this.scene.restart())
		btnNext.on('pointerdown', () => { this.level = Math.min(3, this.level + 1); this.scene.restart() })
	}
}

export default function BridgeBuilderSimulator() {
	const parentRef = useRef<HTMLDivElement>(null)
	const gameRef = useRef<Phaser.Game | null>(null)

	useEffect(() => {
		if (!parentRef.current || gameRef.current) return
		const game = new Phaser.Game({
			type: Phaser.AUTO,
			width: 640,
			height: 400,
			parent: parentRef.current,
			backgroundColor: '#ffffff',
			physics: { default: 'matter', matter: { gravity: { x: 0, y: 1 } } },
			scene: [BridgeSimScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🌉 Bridge Builder Simulator</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


