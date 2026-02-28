import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class GeometryScene extends Phaser.Scene {
	private level = 1
	private info!: Phaser.GameObjects.Text
	private points: Phaser.GameObjects.Arc[] = []
	private lines: Phaser.GameObjects.Line[] = []

	constructor() { super('geometry') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0x0ea5e9, 0.06)
		// Blueprint grid
		for (let x = 20; x < 620; x += 20) this.add.line(0, 0, x, 40, x, 360, 0x93c5fd, 0.3)
		for (let y = 40; y < 360; y += 20) this.add.line(0, 0, 20, y, 620, y, 0x93c5fd, 0.3)
		this.info = this.add.text(16, 10, 'Level 1: Draw an equilateral triangle', { color: '#0f172a' })

		this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
			if (this.points.length >= 10) return
			const dot = this.add.circle(p.x, p.y, 4, 0x1d4ed8)
			this.points.push(dot)
			const n = this.points.length
			if (n > 1) this.lines.push(this.add.line(0, 0, this.points[n-2].x, this.points[n-2].y, this.points[n-1].x, this.points[n-1].y, 0x1d4ed8))
		})

		this.input.keyboard?.on('keydown-ENTER', () => this.validate())
		this.add.text(16, 28, 'Click to place points. ENTER to validate.', { color: '#334155' })
	}

	private validate() {
		if (this.level === 1) {
			// Check 3 points roughly equal sides
			if (this.points.length < 3) return
			const [a,b,c] = this.points
			const ab = Phaser.Math.Distance.Between(a.x,a.y,b.x,b.y)
			const bc = Phaser.Math.Distance.Between(b.x,b.y,c.x,c.y)
			const ca = Phaser.Math.Distance.Between(c.x,c.y,a.x,a.y)
			const ok = Math.abs(ab-bc) < 12 && Math.abs(bc-ca) < 12
			this.add.text(320, 200, ok ? 'Triangle OK! Next (N)' : 'Not equilateral', { color: ok ? '#22c55e' : '#ef4444' }).setOrigin(0.5)
			if (ok) this.input.keyboard?.once('keydown-N', () => { this.level = 2; this.scene.restart() })
		}
	}
}

export default function GeometryBuilder() {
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
			scene: [GeometryScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">📊 Geometry Builder</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


