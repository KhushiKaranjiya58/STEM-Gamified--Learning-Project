import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

type Question = { code: string; options: string[]; correctIndex: number }
type Level = { id: number; title: string; timePerQ: number; questions: Question[] }

class DebugScene extends Phaser.Scene {
	private levels: Level[] = [
		{ id: 1, title: 'Level 1 — Syntax Basics', timePerQ: 20, questions: [
			{ code: 'function sum(a,b) {\n  return a + b // missing ;\n}', options: ['Add ;', 'Rename a to c', 'Remove return'], correctIndex: 0 },
			{ code: 'if (x > 3 {\n  console.log(x)\n}', options: ['Add )', 'Add ;', 'Change > to <'], correctIndex: 0 },
		]},
		{ id: 2, title: 'Level 2 — Logic Fixes', timePerQ: 18, questions: [
			{ code: 'let total = 0\nfor (let i=0; i<items.length; i++) {\n  total += items\n}', options: ['Use items[i]', 'Use i+++', 'Use total = items[i]'], correctIndex: 0 },
			{ code: 'const x = 5\nif (x = 3) {\n  doStuff()\n}', options: ['Use ==', 'Use ===', 'Use x != 3'], correctIndex: 1 },
		]},
		{ id: 3, title: 'Level 3 — Mixed Bugs', timePerQ: 15, questions: [
			{ code: 'const nums = [1,2,3]\nnums.filter(n => { n % 2 === 0 })', options: ['Add return', 'Use map', 'Use find'], correctIndex: 0 },
			{ code: 'const s = undefined\nconsole.log(s.toUpperCase())', options: ['Check s before use', 'Use toLowerCase', 'Change const to let'], correctIndex: 0 },
		]},
	]
	private levelIdx = 0
	private qIdx = 0
	private score = 0
	private timeLeft = 0
	private timerText!: Phaser.GameObjects.Text
	private levelText!: Phaser.GameObjects.Text
	private scoreText!: Phaser.GameObjects.Text
	private codeText!: Phaser.GameObjects.Text
	private optionTexts: Phaser.GameObjects.Text[] = []
	private feedbackText!: Phaser.GameObjects.Text

	constructor() { super('debug') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0xffffff)
		this.add.text(320, 8, 'Code Debugging Challenge', { color: '#0f172a', fontSize: '18px' }).setOrigin(0.5, 0)
		this.levelText = this.add.text(16, 8, '', { color: '#0f172a' })
		this.scoreText = this.add.text(16, 28, 'Score: 0', { color: '#0f172a' })
		this.timerText = this.add.text(620, 8, '', { color: '#0f172a' }).setOrigin(1, 0)
		this.codeText = this.add.text(24, 56, '', { color: '#111827', fontSize: '14px' })
		this.feedbackText = this.add.text(320, 340, '', { color: '#0ea5e9', fontSize: '16px' }).setOrigin(0.5)

		for (let i = 0; i < 3; i++) {
			const t = this.add.text(32, 150 + i * 40, '', { color: '#1f2937', fontSize: '16px', backgroundColor: '#e5e7eb' })
				.setPadding(8, 6, 8, 6)
				.setInteractive({ useHandCursor: true })
			t.on('pointerover', () => t.setStyle({ backgroundColor: '#bfdbfe' }))
			t.on('pointerout', () => t.setStyle({ backgroundColor: '#e5e7eb' }))
			t.on('pointerdown', () => this.handleAnswer(i))
			this.optionTexts.push(t)
		}

		this.startLevel(0)
	}

	private startLevel(level: number) {
		this.levelIdx = level
		this.qIdx = 0
		this.timeLeft = this.levels[this.levelIdx].timePerQ
		this.levelText.setText(this.levels[this.levelIdx].title)
		this.timerText.setText(`${this.timeLeft}s`)
		this.time.addEvent({ delay: 1000, loop: true, callback: () => {
			if (this.timeLeft <= 0) { this.handleTimeout(); return }
			this.timeLeft -= 1
			this.timerText.setText(`${this.timeLeft}s`)
		}})
		this.loadQuestion()
	}

	private loadQuestion() {
		const q = this.levels[this.levelIdx].questions[this.qIdx]
		this.codeText.setText(q.code)
		this.optionTexts.forEach((t, i) => t.setText(`${i+1}. ${q.options[i] ?? ''}`))
	}

	private handleAnswer(i: number) {
		const level = this.levels[this.levelIdx]
		const q = level.questions[this.qIdx]
		const correct = i === q.correctIndex
		if (correct) {
			this.score += 10 + Math.max(0, this.timeLeft)
			this.feedbackText.setText('Correct!')
		} else {
			this.score -= 5
			this.feedbackText.setText('Try again! (-5)')
		}
		this.scoreText.setText(`Score: ${this.score}`)
		this.time.delayedCall(600, () => {
			if (!correct) return
			this.qIdx += 1
			if (this.qIdx >= level.questions.length) {
				if (this.levelIdx + 1 < this.levels.length) this.startLevel(this.levelIdx + 1)
				else this.endGame()
			} else {
				this.timeLeft = level.timePerQ
				this.loadQuestion()
			}
		})
	}

	private handleTimeout() {
		this.score -= 5
		this.scoreText.setText(`Score: ${this.score}`)
		this.feedbackText.setText('Time up! (-5)')
		const level = this.levels[this.levelIdx]
		this.time.delayedCall(600, () => {
			this.qIdx += 1
			if (this.qIdx >= level.questions.length) {
				if (this.levelIdx + 1 < this.levels.length) this.startLevel(this.levelIdx + 1)
				else this.endGame()
			} else {
				this.timeLeft = level.timePerQ
				this.loadQuestion()
			}
		})
	}

	private endGame() {
		this.scene.pause()
		const overlay = this.add.rectangle(320, 200, 640, 400, 0x000000, 0.35)
		this.add.text(320, 180, `Final Score: ${this.score}`, { color: '#ffffff', fontSize: '18px' }).setOrigin(0.5)
		this.add.text(320, 210, 'R - Retry', { color: '#ffffff', fontSize: '16px' }).setOrigin(0.5)
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
		this.levelIdx = 0; this.qIdx = 0; this.score = 0
	}
}

export default function CodeDebuggingChallenge() {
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
			scene: [DebugScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🧩 Code Debugging Challenge</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


