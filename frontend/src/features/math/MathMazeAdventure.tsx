import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

type Q = { text: string; answer: string; options: string[] }

class MazeScene extends Phaser.Scene {
	private level = 1
	private timer = 60
	private score = 0
	private hud!: Phaser.GameObjects.Text
	private player!: Phaser.GameObjects.Rectangle
	private door!: Phaser.GameObjects.Rectangle
	private qPopup?: Phaser.GameObjects.Container
	private questions: Record<number, Q[]> = {
		1: [
			{ text: '5 + 3 = ?', answer: '8', options: ['6', '7', '8'] },
			{ text: '9 - 4 = ?', answer: '5', options: ['5', '6', '7'] },
		],
		2: [
			{ text: '6 × 7 = ?', answer: '42', options: ['36', '42', '40'] },
			{ text: '20 ÷ 5 = ?', answer: '4', options: ['2', '4', '5'] },
		],
		3: [
			{ text: '2x + 3 = 11 → x = ?', answer: '4', options: ['3', '4', '5'] },
			{ text: 'x + x = 10 → x = ?', answer: '5', options: ['4', '5', '6'] },
		],
	}

	constructor() { super('maze') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0x0ea5e9, 0.08)
		this.add.text(320, 8, 'Math Maze Adventure', { color: '#0f172a', fontSize: '18px' }).setOrigin(0.5, 0)
		this.hud = this.add.text(16, 8, 'Time: 60  Score: 0  Lvl: 1', { color: '#0f172a' })
		this.time.addEvent({ delay: 1000, loop: true, callback: () => {
			this.timer -= 1
			this.hud.setText(`Time: ${this.timer}  Score: ${this.score}  Lvl: ${this.level}`)
			if (this.timer <= 0) this.endLevel(false)
		}})

		// Glowing maze walls (simplified)
		for (let i = 0; i < 8; i++) {
			this.add.rectangle(80 + i * 70, 120 + (i % 2) * 40, 60, 10, 0x93c5fd, 0.8)
		}
		this.player = this.add.rectangle(80, 320, 18, 18, 0x22c55e)
		this.door = this.add.rectangle(560, 80, 28, 28, 0xf59e0b)

		this.input.keyboard?.on('keydown', (e: KeyboardEvent) => {
			if (this.qPopup?.visible) return
			let dx = 0, dy = 0
			if (e.key === 'ArrowUp') dy = -10
			else if (e.key === 'ArrowDown') dy = 10
			else if (e.key === 'ArrowLeft') dx = -10
			else if (e.key === 'ArrowRight') dx = 10
			this.player.x = Phaser.Math.Clamp(this.player.x + dx, 20, 620)
			this.player.y = Phaser.Math.Clamp(this.player.y + dy, 40, 360)
			if (Phaser.Geom.Intersects.RectangleToRectangle(this.player.getBounds(), this.door.getBounds())) this.openCheckpoint()
		})

		// Start popup
		this.showQuestion('Start Level?', ['Go'], 'Go', () => {})
	}

	private openCheckpoint() {
		const q = Phaser.Utils.Array.GetRandom(this.questions[this.level])
		this.showQuestion(q.text, q.options, q.answer, (correct) => {
			if (correct) {
				this.score += 20
				this.door.setPosition(Phaser.Math.Between(120, 560), Phaser.Math.Between(60, 320))
				if (this.level === 1) this.level = 2
				else if (this.level === 2) this.level = 3
				else this.endLevel(true)
			} else {
				this.timer = Math.max(0, this.timer - 5)
			}
			this.hud.setText(`Time: ${this.timer}  Score: ${this.score}  Lvl: ${this.level}`)
		})
	}

	private showQuestion(text: string, options: string[], answer: string, cb: (correct: boolean) => void) {
		this.qPopup?.destroy()
		const c = this.add.container(320, 200)
		const overlay = this.add.rectangle(0, 0, 420, 200, 0x000000, 0.5)
		const box = this.add.rectangle(0, 0, 400, 180, 0xffffff).setStrokeStyle(2, 0x3b82f6)
		const title = this.add.text(0, -60, text, { color: '#111827', wordWrap: { width: 360 } }).setOrigin(0.5)
		c.add([overlay, box, title])
		options.forEach((opt, i) => {
			const btn = this.add.text(0, -10 + i * 32, opt, { color: '#ffffff', backgroundColor: '#3b82f6', padding: { x: 8, y: 4 } }).setOrigin(0.5).setInteractive({ useHandCursor: true })
			btn.on('pointerdown', () => { c.setVisible(false); cb(opt === answer) })
			c.add(btn)
		})
		this.qPopup = c
	}

	private endLevel(win: boolean) {
		this.add.text(320, 200, win ? 'Level Complete' : 'Time Up', { color: win ? '#22c55e' : '#ef4444' }).setOrigin(0.5)
		this.add.text(320, 230, 'R - Retry', { color: '#0f172a' }).setOrigin(0.5)
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
	}
}

export default function MathMazeAdventure() {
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
			scene: [MazeScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🧠 Math Maze Adventure</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


