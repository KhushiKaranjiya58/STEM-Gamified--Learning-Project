import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

type Eq = { prompt: string; answer: string }

class TycoonScene extends Phaser.Scene {
	private coins = 0
	private level = 1
	private timer = 60
	private hud!: Phaser.GameObjects.Text
	private eqText!: Phaser.GameObjects.Text
	private options: Phaser.GameObjects.Text[] = []

	private equations: Eq[] = [
		{ prompt: '2x + 3 = 9 → x=?', answer: '3' },
		{ prompt: 'x² - 5x + 6 = 0 → x=?', answer: '2 or 3' },
		{ prompt: '3x - 9 = 0 → x=?', answer: '3' },
	]

	constructor() { super('tycoon') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0x0ea5e9, 0.05)
		this.hud = this.add.text(16, 12, 'Coins: 0  Lvl: 1  Time: 60', { color: '#0f172a' })
		this.eqText = this.add.text(320, 120, '', { color: '#111827', fontSize: '16px' }).setOrigin(0.5)
		this.time.addEvent({ delay: 1000, loop: true, callback: () => {
			this.timer -= 1
			this.hud.setText(`Coins: ${this.coins}  Lvl: ${this.level}  Time: ${this.timer}`)
			if (this.timer <= 0) this.endLevel()
		}})

		this.loadEquation()
	}

	private loadEquation() {
		this.options.forEach(o => o.destroy()); this.options = []
		const e = Phaser.Utils.Array.GetRandom(this.equations)
		this.eqText.setText(e.prompt)
		const answers = [e.answer, '1', '2', '3', '4'].sort(() => Math.random() - 0.5).slice(0, 3)
		answers.forEach((ans, i) => {
			const t = this.add.text(320, 170 + i * 36, ans, { color: '#ffffff', backgroundColor: '#22c55e', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive({ useHandCursor: true })
			t.on('pointerdown', () => this.handleAnswer(ans === e.answer))
			this.options.push(t)
		})
	}

	private handleAnswer(ok: boolean) {
		if (ok) this.coins += 10
		else this.coins = Math.max(0, this.coins - 5)
		this.hud.setText(`Coins: ${this.coins}  Lvl: ${this.level}  Time: ${this.timer}`)
		this.loadEquation()
	}

	private endLevel() {
		this.add.text(320, 200, 'Level Complete! (R to retry, N next)', { color: '#0f172a' }).setOrigin(0.5)
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
		this.input.keyboard?.once('keydown-N', () => { this.level = Math.min(3, this.level + 1); this.timer = 60; this.scene.restart() })
	}
}

export default function AlgebraTycoon() {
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
			scene: [TycoonScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🧮 Algebra Tycoon</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


