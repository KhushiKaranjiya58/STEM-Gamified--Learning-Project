import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class BridgeScene extends Phaser.Scene {
	private score = 0
	private infoText!: Phaser.GameObjects.Text
	private feedbackText!: Phaser.GameObjects.Text
	private supports: Phaser.GameObjects.Rectangle[] = []
	private beams: Phaser.GameObjects.Rectangle[] = []

	constructor() { super('bridge') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0xffffff)
		this.add.text(320, 12, 'Bridge Builder', { color: '#0f172a', fontSize: '18px' }).setOrigin(0.5, 0)
		this.infoText = this.add.text(16, 40, 'Drag beams/pillars to span the gap. Press T to test.', { color: '#111827' })
		this.feedbackText = this.add.text(320, 360, '', { color: '#0ea5e9' }).setOrigin(0.5)

		// River gap
		this.add.rectangle(320, 260, 360, 100, 0x93c5fd, 0.6)

		// Side panel materials
		const pillar = this.add.rectangle(600, 100, 16, 120, 0x6b7280).setInteractive({ draggable: true })
		const beam = this.add.rectangle(600, 180, 120, 16, 0x9ca3af).setInteractive({ draggable: true })
		const rope = this.add.rectangle(600, 240, 6, 120, 0x94a3b8).setInteractive({ draggable: true })
		this.input.setDraggable([pillar, beam, rope])
		this.input.on('drag', (_p: any, g: any, x: number, y: number) => { g.x = x; g.y = y })

		// Mark land edges as supports
		const leftRock = this.add.rectangle(140, 230, 80, 140, 0x475569)
		const rightRock = this.add.rectangle(500, 230, 80, 140, 0x475569)
		this.supports.push(leftRock, rightRock)

		// Drop to place
		this.input.on('pointerup', (_p: any, x: number, y: number) => {
			// If a draggable is over river top zone, clone a beam/pillar for placement
		})

		// Test bridge with a simple car
		this.input.keyboard?.on('keydown-T', () => this.testBridge())
	}

	private testBridge() {
		// Simplified: if any placed beam spans near center between rocks, consider success
		const hasSpan = this.children.getChildren().some(obj => {
			const r = obj as any
			return r.width >= 120 && r.y < 220 && r.y > 160 && r.x > 200 && r.x < 440
		})
		if (hasSpan) {
			this.score += 50
			this.feedbackText.setText('Vehicle crosses! +50  (R to retry)')
		} else {
			this.feedbackText.setText('Bridge collapsed! (R to retry)')
		}
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
	}
}

export default function BridgeBuilder() {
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
			scene: [BridgeScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🌉 Bridge Builder</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


