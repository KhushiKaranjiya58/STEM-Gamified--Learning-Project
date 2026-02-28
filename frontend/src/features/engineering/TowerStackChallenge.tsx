import { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class TowerScene extends Phaser.Scene {
	private score = 0
	private height = 0
	private timer = 60
	private hud!: Phaser.GameObjects.Text
	private current!: Phaser.GameObjects.Rectangle

	constructor() { super('tower') }

	create() {
		this.add.rectangle(320, 200, 640, 400, 0xffffff)
		this.hud = this.add.text(16, 12, 'Height: 0  Score: 0  Time: 60', { color: '#0f172a' })
		this.spawnBlock()
		this.time.addEvent({ delay: 1000, loop: true, callback: () => {
			this.timer -= 1
			this.hud.setText(`Height: ${this.height}  Score: ${this.score}  Time: ${this.timer}`)
			if (this.timer <= 0) this.endGame('Time up!')
		}})
		this.input.keyboard?.on('keydown-SPACE', () => this.dropBlock())
	}

	private spawnBlock() {
		const w = Phaser.Math.Between(60, 140)
		this.current = this.add.rectangle(100, 60, w, 20, 0x93c5fd)
		this.tweens.add({ targets: this.current, x: 540, duration: 1200, yoyo: true, repeat: -1 })
	}

	private dropBlock() {
		this.tweens.killTweensOf(this.current)
		this.tweens.add({ targets: this.current, y: 360 - this.height * 20, duration: 300, onComplete: () => {
			// Simple stability: width overlapping center line more than half counts as stable
			if (Math.abs(this.current.x - 320) <= this.current.width / 2) {
				this.height += 1
				this.score += 10
				this.spawnBlock()
				this.hud.setText(`Height: ${this.height}  Score: ${this.score}  Time: ${this.timer}`)
			} else {
				this.endGame('Tower collapsed!')
			}
		}})
	}

	private endGame(msg: string) {
		this.add.text(320, 200, `${msg}  R - Retry`, { color: '#ef4444' }).setOrigin(0.5)
		this.input.keyboard?.once('keydown-R', () => this.scene.restart())
	}
}

export default function TowerStackChallenge() {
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
			scene: [TowerScene],
		})
		gameRef.current = game
		return () => { game.destroy(true); gameRef.current = null }
	}, [])

	return (
		<section className="w-full flex justify-center p-4">
			<div className="w-full max-w-4xl">
				<div className="bg-white shadow rounded-lg p-4">
					<h2 className="text-xl font-semibold mb-3">🏗️ Tower Stack Challenge</h2>
					<div ref={parentRef} className="w-[640px] h-[400px] mx-auto" />
				</div>
			</div>
		</section>
	)
}


