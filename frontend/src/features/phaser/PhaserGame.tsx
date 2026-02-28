import React, { useEffect, useRef } from 'react'
import Phaser from 'phaser'

class DemoScene extends Phaser.Scene {
	constructor() {
		super('demo')
	}

	preload() {}

	create() {
		const text = this.add.text(100, 100, 'Phaser Ready', { color: '#000' })
		this.tweens.add({ targets: text, x: 300, duration: 2000, yoyo: true, repeat: -1 })
	}
}

export default function PhaserGame() {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const gameRef = useRef<Phaser.Game | null>(null)

	useEffect(() => {
		if (!containerRef.current || gameRef.current) return
		const game = new Phaser.Game({
			type: Phaser.AUTO,
			width: 640,
			height: 360,
			backgroundColor: '#ffffff',
			parent: containerRef.current,
			scene: [DemoScene],
		})
		gameRef.current = game
		return () => {
			game.destroy(true)
			gameRef.current = null
		}
	}, [])

	return <div ref={containerRef} className="w-full h-[360px]" />
}


