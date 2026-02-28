import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class RobotScene extends Phaser.Scene {
	private gridSize = 8
	private cell = 48
	private robot!: Phaser.GameObjects.Rectangle
	private goal!: Phaser.GameObjects.Rectangle
	private obstacles: Phaser.GameObjects.Rectangle[] = []
	private level = 1
	private movesLeft = 20
	private score = 0
	private infoText!: Phaser.GameObjects.Text
	private hudText!: Phaser.GameObjects.Text

	constructor() { super('robot') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0xffffff)
		this.add.text(320, 16, 'Robot Navigation', { color: '#0f172a', fontSize: '18px' }).setOrigin(0.5, 0)
		this.infoText = this.add.text(16, 40, 'Use arrows. Reach the goal with limited moves.', { color: '#111827' })
		this.hudText = this.add.text(16, 20, 'Moves: 20  Score: 0', { color: '#0f172a' })

		// Grid
		const offsetX = 80, offsetY = 72
		for (let r = 0; r < this.gridSize; r++) {
			for (let c = 0; c < this.gridSize; c++) {
				this.add.rectangle(offsetX + c * this.cell, offsetY + r * this.cell, this.cell - 2, this.cell - 2, 0xf1f5f9).setOrigin(0, 0)
			}
		}

		// Robot and goal
		this.robot = this.add.rectangle(offsetX, offsetY, this.cell - 6, this.cell - 6, 0x38bdf8).setOrigin(0, 0)
		this.goal = this.add.rectangle(offsetX + (this.gridSize - 1) * this.cell, offsetY + (this.gridSize - 1) * this.cell, this.cell - 6, this.cell - 6, 0x22c55e).setOrigin(0, 0)

		// Obstacles
		this.obstacles = [
			this.add.rectangle(offsetX + 3 * this.cell, offsetY + 2 * this.cell, this.cell - 6, this.cell - 6, 0x94a3b8).setOrigin(0, 0),
			this.add.rectangle(offsetX + 4 * this.cell, offsetY + 4 * this.cell, this.cell - 6, this.cell - 6, 0x94a3b8).setOrigin(0, 0),
		]

		// Controls
		this.input.keyboard?.on('keydown', (e: KeyboardEvent) => {
			let dx = 0, dy = 0
			if (e.key === 'ArrowUp') dy = -1
			else if (e.key === 'ArrowDown') dy = 1
			else if (e.key === 'ArrowLeft') dx = -1
			else if (e.key === 'ArrowRight') dx = 1
			else if (e.key.toLowerCase() === 'r') return this.scene.restart()

			if (dx || dy) this.tryMove(dx, dy)
		})
	}

	private tryMove(dx: number, dy: number) {
		const nx = this.robot.x + dx * this.cell
		const ny = this.robot.y + dy * this.cell
		// Bounds
		if (nx < this.robot.originX || ny < this.robot.originY) return
		if (nx > 80 + (this.gridSize - 1) * this.cell || ny > 72 + (this.gridSize - 1) * this.cell) return
		// Obstacle collision
		const willHit = this.obstacles.some(o => Math.abs(o.x - nx) < 2 && Math.abs(o.y - ny) < 2)
		if (willHit) return
		this.robot.setPosition(nx, ny)
		this.movesLeft -= 1
		this.hudText.setText(`Moves: ${this.movesLeft}  Score: ${this.score}`)
		if (this.movesLeft <= 0) return this.fail('Out of moves')
		if (Math.abs(this.robot.x - this.goal.x) < 2 && Math.abs(this.robot.y - this.goal.y) < 2) this.win()
	}

	private win() {
		this.score += 50 + Math.max(0, this.movesLeft * 2)
		this.hudText.setText(`Moves: ${this.movesLeft}  Score: ${this.score}`)
		this.add.text(320, 360, 'Goal! R - Retry', { color: '#0ea5e9' }).setOrigin(0.5)
	}

	private fail(message: string) {
		this.add.text(320, 360, `${message}. R - Retry`, { color: '#ef4444' }).setOrigin(0.5)
	}
}

export default function RobotNavigationPuzzle() {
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
			scene: [RobotScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🤖 Robot Navigation Puzzle</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


