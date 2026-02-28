import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

type Item = { value: number, label: string }

class FractionScene extends Phaser.Scene {
	private level = 1
	private score = 0
	private target = 1
	private sum = 0
	private hud!: Phaser.GameObjects.Text
	private player!: Phaser.GameObjects.Rectangle
	private items: Phaser.GameObjects.Text[] = []

	constructor() { super('fraction') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0x0ea5e9, 0.05)
		this.hud = this.add.text(16, 12, 'Score: 0  Sum: 0/1  Lvl: 1', { color: '#0f172a' })
		this.player = this.add.rectangle(320, 360, 24, 16, 0x22c55e)
		this.spawnWave()
		this.input.keyboard?.on('keydown', (e: KeyboardEvent) => {
			if (e.key === 'ArrowLeft') this.player.x -= 16
			else if (e.key === 'ArrowRight') this.player.x += 16
			this.player.x = Phaser.Math.Clamp(this.player.x, 24, 616)
		})
	}

	private spawnWave() {
		this.items.forEach(t => t.destroy()); this.items = []
		const pool: Item[] = this.level === 1
			? [{value: 1/2, label: '1/2'}, {value: 1/3, label: '1/3'}, {value: 1/4, label: '1/4'}]
			: this.level === 2
				? [{value: 3/4, label: '3/4'}, {value: -1/4, label: '-1/4'}, {value: 1/2, label: '1/2'}]
				: [{value: 1/2, label: '1/2'}, {value: 1/3, label: '1/3'}, {value: 1/6, label: '1/6'}]
		for (let i = 0; i < 6; i++) {
			const it = Phaser.Utils.Array.GetRandom(pool)
			const t = this.add.text(Phaser.Math.Between(40, 600), 60, it.label, { color: '#111827', backgroundColor: '#e5e7eb' }).setPadding(6,4,6,4)
			this.items.push(t)
			this.tweens.add({ targets: t, y: 360, duration: Phaser.Math.Between(2000, 4000), onUpdate: () => this.checkCatch(t, it) })
		}
	}

	private checkCatch(t: Phaser.GameObjects.Text, it: Item) {
		if (!t.visible) return
		if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), t.getBounds())) {
			this.sum += it.value
			t.setVisible(false)
			if (Math.abs(this.sum - this.target) < 0.001) {
				this.score += 50
				this.level = Math.min(3, this.level + 1)
				this.sum = 0
				this.hud.setText(`Score: ${this.score}  Sum: ${this.sum}/1  Lvl: ${this.level}`)
				this.spawnWave()
			} else if (this.sum > this.target + 0.001 || this.sum < -1) {
				this.score = Math.max(0, this.score - 10)
				this.sum = 0
				this.hud.setText(`Score: ${this.score}  Sum: ${this.sum}/1  Lvl: ${this.level}`)
				this.spawnWave()
			} else {
				this.hud.setText(`Score: ${this.score}  Sum: ${this.sum.toFixed(2)}/1  Lvl: ${this.level}`)
			}
		}
	}
}

export default function FractionQuest() {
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
			scene: [FractionScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🔢 Fraction Quest</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


