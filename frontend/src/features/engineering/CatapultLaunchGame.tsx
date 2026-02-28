import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class CatapultScene extends Phaser.Scene {
	private angle = 45
	private power = 50
	private score = 0
	private hud!: Phaser.GameObjects.Text
	private projectile!: Phaser.GameObjects.Arc

	constructor() { super('catapult') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0xffffff)
		this.hud = this.add.text(16, 12, 'Angle: 45  Power: 50  Score: 0', { color: '#0f172a' })
		this.add.text(16, 32, 'Up/Down=Angle  Left/Right=Power  Space=Launch  R=Retry', { color: '#111827' })

		// Simple target
		const target = this.add.rectangle(520, 300, 40, 40, 0x22c55e)

		this.projectile = this.add.circle(80, 320, 8, 0x0ea5e9)

		this.input.keyboard?.on('keydown', (e: KeyboardEvent) => {
			if (e.key === 'ArrowUp') this.angle = Math.min(80, this.angle + 2)
			else if (e.key === 'ArrowDown') this.angle = Math.max(10, this.angle - 2)
			else if (e.key === 'ArrowRight') this.power = Math.min(100, this.power + 2)
			else if (e.key === 'ArrowLeft') this.power = Math.max(10, this.power - 2)
			else if (e.code === 'Space') this.launch(target)
			else if (e.key.toLowerCase() === 'r') this.scene.restart()
			this.hud.setText(`Angle: ${this.angle}  Power: ${this.power}  Score: ${this.score}`)
		})
	}

	private launch(target: Phaser.GameObjects.Rectangle) {
		const startX = 80, startY = 320
		this.projectile.setPosition(startX, startY)
		const rad = (Math.PI / 180) * this.angle
		const vx = Math.cos(rad) * (this.power / 2)
		const vy = -Math.sin(rad) * (this.power / 2)
		const g = 0.3
		let t = 0
		this.time.addEvent({ delay: 16, loop: true, callback: () => {
			t += 1
			const x = startX + vx * t
			const y = startY + vy * t + 0.5 * g * t * t
			this.projectile.setPosition(x, y)
			// ground or off-screen
			if (y > 360 || x > 640) return this.endFlight(false, target)
			// simple hit test
			if (Phaser.Geom.Intersects.RectangleToRectangle(this.projectile.getBounds(), target.getBounds())) {
				this.endFlight(true, target)
			}
		}})
	}

	private endFlight(hit: boolean, target: Phaser.GameObjects.Rectangle) {
		if (hit) {
			this.score += 25
			this.add.text(320, 200, 'Hit! R - Retry', { color: '#22c55e' }).setOrigin(0.5)
		} else {
			this.add.text(320, 200, 'Miss! R - Retry', { color: '#ef4444' }).setOrigin(0.5)
		}
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
	}
}

export default function CatapultLaunchGame() {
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
			scene: [CatapultScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🏹 Catapult Launch Game</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


