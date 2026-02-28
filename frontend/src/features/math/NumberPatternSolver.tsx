import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

type Pattern = { seq: (number | '?')[], answer: number, choices: number[] }

class PatternScene extends Phaser.Scene {
	private score = 0
	private timer = 45
	private hud!: Phaser.GameObjects.Text
	private seqText!: Phaser.GameObjects.Text

	private patterns: Pattern[] = [
		{ seq: [2,4,8,'?'], answer: 16, choices: [12, 16, 18] },
		{ seq: [5,10,20,'?'], answer: 40, choices: [25, 30, 40] },
		{ seq: [3,6,9,12,'?'], answer: 15, choices: [14, 15, 18] },
	]

	constructor() { super('pattern') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0x0ea5e9, 0.05)
		this.hud = this.add.text(16, 12, 'Score: 0  Time: 45', { color: '#0f172a' })
		this.seqText = this.add.text(320, 160, '', { color: '#111827', fontSize: '18px' }).setOrigin(0.5)
		this.loadPattern()
		this.time.addEvent({ delay: 1000, loop: true, callback: () => {
			this.timer -= 1
			this.hud.setText(`Score: ${this.score}  Time: ${this.timer}`)
		}})
	}

	private loadPattern() {
		const p = Phaser.Utils.Array.GetRandom(this.patterns)
		this.seqText.setText(p.seq.join(', '))
		p.choices.forEach((c, i) => {
			const t = this.add.text(320, 220 + i * 34, `${c}`, { color: '#ffffff', backgroundColor: '#3b82f6', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive({ useHandCursor: true })
			t.on('pointerdown', () => this.handleAnswer(c === p.answer))
		})
	}

	private handleAnswer(ok: boolean) {
		if (ok) { this.score += 10 } else { this.score = Math.max(0, this.score - 5) }
		this.hud.setText(`Score: ${this.score}  Time: ${this.timer}`)
		this.children.removeAll();
		this.create() // reset UI scene quickly
	}
}

export default function NumberPatternSolver() {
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
			scene: [PatternScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🧩 Number Pattern Solver</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


