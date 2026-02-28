// src/features/phaser/GravityGame.tsx
import { useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'

// ---------------------
// Phaser Scene
// ---------------------
class GravityScene extends Phaser.Scene {
  ball!: Phaser.Physics.Arcade.Image
  platform!: Phaser.Physics.Arcade.Image
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  retryText!: Phaser.GameObjects.Text
  isOver = false
  titleText!: Phaser.GameObjects.Text
  infoText!: Phaser.GameObjects.Text

  constructor() {
    super('gravity')
  }

  create() {
    // Physics world bounds
    this.physics.world.setBounds(0, 0, 640, 400)

    // Create a simple circle texture for the ball
    const radius = 14
    const gfx = this.add.graphics({ x: 0, y: 0 })
    gfx.fillStyle(0x1f2937, 1) // slate-800
    gfx.fillCircle(radius, radius, radius)
    gfx.generateTexture('ball', radius * 2, radius * 2)
    gfx.destroy()

    // Ball (dynamic)
    this.ball = this.physics.add.image(320, 40, 'ball')
    this.ball.setCircle(radius)
    this.ball.setBounce(0)
    this.ball.setCollideWorldBounds(false)
    ;(this.ball.body as Phaser.Physics.Arcade.Body).setMaxVelocity(260, 900)
    this.ball.setDragX(500)

    // Platform (static)
    const platformWidth = 220
    const platformHeight = 18
    const platformY = 320
    const platformGfx = this.add.graphics()
    platformGfx.fillStyle(0x16a34a, 1) // green-600
    platformGfx.fillRoundedRect((640 - platformWidth) / 2, platformY, platformWidth, platformHeight, 6)
    platformGfx.generateTexture('platformTex', platformWidth, platformHeight)
    platformGfx.clear()

    this.platform = this.physics.add.staticImage(320, platformY + platformHeight / 2, 'platformTex')
    this.platform.setSize(platformWidth, platformHeight)
    this.platform.refreshBody()

    // Ground (world bottom visual)
    const ground = this.add.rectangle(320, 398, 640, 4, 0x0ea5e9)
    this.physics.add.existing(ground, true)

    // Input
    this.cursors = this.input.keyboard!.createCursorKeys()

    // Scene UI
    this.titleText = this.add.text(320, 20, 'Gravity Game', {
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial',
      fontSize: '18px',
      color: '#0f172a',
    }).setOrigin(0.5, 0)

    this.infoText = this.add.text(320, 52, 'Use ← → to steer. Land softly.', {
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial',
      fontSize: '14px',
      color: '#334155',
    }).setOrigin(0.5, 0)

    this.retryText = this.add.text(320, 200, 'R - Retry', {
      fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial',
      fontSize: '24px',
      color: '#0ea5e9',
    }).setOrigin(0.5).setVisible(false)

    // Collisions
    this.physics.add.collider(this.ball, this.platform, (obj1, _obj2) => {
      const ball = obj1 as Phaser.Physics.Arcade.Image
      const impactSpeed = Math.abs((ball.body as Phaser.Physics.Arcade.Body).velocity.y)
      if (impactSpeed <= 180) this.handleWin()
      else this.handleFail('Too hard!')
    })

    // Gravity
    this.physics.world.gravity.set(0, 700)
  }

  update() {
    if (this.isOver || !this.cursors) return

    const accel = 460
    if (this.cursors.left?.isDown) this.ball.setAccelerationX(-accel)
    else if (this.cursors.right?.isDown) this.ball.setAccelerationX(accel)
    else this.ball.setAccelerationX(0)

    if (this.ball.y > 410) this.handleFail('Missed platform')
  }

  handleWin() {
    if (this.isOver) return
    this.isOver = true
    this.retryText.setText('Nice landing!\nR - Retry').setVisible(true)
    this.ball.setAcceleration(0)
    this.ball.setVelocity(0)
    this.time.delayedCall(50, () => this.freezePhysics())
    this.enableRestart()
  }

  handleFail(_message: string) {
    if (this.isOver) return
    this.isOver = true
    this.retryText.setText('R - Retry').setVisible(true)
    this.time.delayedCall(50, () => this.freezePhysics())
    this.tweens.add({ targets: this.ball, angle: 10, duration: 150, yoyo: true, repeat: 2 })
    this.enableRestart()
  }

  freezePhysics() {
    ;(this.ball.body as Phaser.Physics.Arcade.Body).enable = false
  }

  enableRestart() {
    this.input.keyboard!.once('keydown-R', () => {
      this.scene.restart()
    })
  }
}

// ---------------------
// React Component
// ---------------------
export default function GravityGame() {
  const containerRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<Phaser.Game | null>(null)
  const scaleAreaRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return
    const game = new Phaser.Game({
      type: Phaser.AUTO,
      width: 640,
      height: 400,
      parent: containerRef.current,
      backgroundColor: '#ffffff',
      physics: {
        default: 'arcade',
        arcade: { gravity: { x: 0, y: 700 }, debug: false },
      },
      scene: [GravityScene],
    })
    gameRef.current = game
    return () => {
      game.destroy(true)
      gameRef.current = null
    }
  }, [])

  useEffect(() => {
    const el = scaleAreaRef.current
    if (!el) return
    const handleResize = () => {
      const availableWidth = el.clientWidth
      const nextScale = Math.min(1, availableWidth / 640)
      setScale(nextScale)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section className="w-full flex justify-center p-4">
      <div className="w-full max-w-5xl">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="mb-4">
            <h2 className="text-xl font-semibold">🎮 Gravity Game</h2>
          </div>
          <div className="w-full flex justify-center">
            <div ref={scaleAreaRef} className="w-full max-w-full">
              <div
                className="mx-auto origin-top"
                style={{ width: 640, height: 400, transform: `scale(${scale})` }}
              >
                <div
                  ref={containerRef}
                  className="w-[640px] h-[400px] overflow-hidden"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
