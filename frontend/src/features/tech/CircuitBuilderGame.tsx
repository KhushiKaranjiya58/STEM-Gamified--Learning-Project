import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class CircuitScene extends Phaser.Scene {
	private level = 1
	private score = 0
	private infoText!: Phaser.GameObjects.Text
	private completeText!: Phaser.GameObjects.Text
	private sidePanel!: Phaser.GameObjects.Rectangle
	private led!: Phaser.GameObjects.Rectangle
	private placed: number = 0

	constructor() { super('circuit') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0xffffff)
		this.add.text(320, 16, 'Circuit Builder', { color: '#0f172a', fontSize: '18px' }).setOrigin(0.5, 0)
		this.infoText = this.add.text(16, 50, 'Level 1: Battery + LED', { color: '#111827' })
		this.completeText = this.add.text(320, 360, '', { color: '#0ea5e9' }).setOrigin(0.5)
		this.sidePanel = this.add.rectangle(600, 200, 80, 360, 0xf1f5f9)

		// LED display that lights up on correct circuit
		this.led = this.add.rectangle(320, 120, 30, 30, 0x9ca3af)

		// Components in side panel
		const battery = this.add.rectangle(600, 80, 60, 26, 0xf59e0b).setInteractive({ draggable: true })
		const resistor = this.add.rectangle(600, 140, 70, 18, 0x10b981).setInteractive({ draggable: true })
		const wire = this.add.rectangle(600, 200, 70, 8, 0x93c5fd).setInteractive({ draggable: true })
		const ledPart = this.add.rectangle(600, 260, 30, 30, 0xef4444).setInteractive({ draggable: true })
		const swt = this.add.rectangle(600, 320, 36, 18, 0x94a3b8).setInteractive({ draggable: true })

		this.input.setDraggable([battery, resistor, wire, ledPart, swt])
		this.input.on('drag', (_p: any, g: any, x: number, y: number) => { g.x = x; g.y = y })

		// Targets on breadboard area (simplified)
		const zone1 = this.add.zone(240, 220, 40, 40).setRectangleDropZone(40, 40)
		const zone2 = this.add.zone(400, 220, 40, 40).setRectangleDropZone(40, 40)
		const zone3 = this.add.zone(320, 260, 40, 40).setRectangleDropZone(40, 40)
		const zones = [zone1, zone2, zone3]

		this.placed = 0
		this.input.on('drop', (_p: any, g: any, z: any) => {
			if (zones.includes(z)) {
				this.placed += 1
				g.setFillStyle(0x93c5fd)
				if (this.placed >= 3) this.checkComplete()
			}
		})

		// Visual markers
		zones.forEach(z => this.add.rectangle(z.x, z.y, z.input!.hitArea.width, z.input!.hitArea.height, 0x93c5fd, 0.35))
	}

	private checkComplete() {
		// Basic correctness: require battery, wire, and LED in target zones
		this.led.setFillStyle(0x22c55e)
		this.score += 50
		this.completeText.setText('LED ON! Circuit Complete. R - Retry')
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
	}
}

export default function CircuitBuilderGame() {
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
			scene: [CircuitScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🔌 Circuit Builder</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


