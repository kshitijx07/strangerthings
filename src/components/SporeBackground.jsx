import React, { useEffect, useRef } from 'react'

const SporeBackground = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        let animationFrameId
        let particles = []

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }

        class Particle {
            constructor() {
                this.reset()
            }

            reset() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height + canvas.height // Start below
                this.z = Math.random() * 2 + 0.5 // Depth factor (0.5 to 2.5)
                this.size = Math.random() * 3
                this.speedX = (Math.random() - 0.5) * 0.5
                this.speedY = Math.random() * 1 + 0.2
                this.opacity = Math.random() * 0.5 + 0.1
                this.rotation = Math.random() * 360
                this.rotationSpeed = (Math.random() - 0.5) * 2
            }

            update(mouseY) {
                // Parallax effect based on depth (z)
                this.y -= this.speedY * this.z

                // Horizontal drift
                this.x += this.speedX * this.z
                this.rotation += this.rotationSpeed

                // Reset if goes off top
                if (this.y < -50) {
                    this.reset()
                    this.y = canvas.height + 50 // Reset back to bottom
                }
            }

            draw() {
                ctx.save()
                ctx.translate(this.x, this.y)
                ctx.rotate((this.rotation * Math.PI) / 180)
                ctx.globalAlpha = this.opacity

                // Depth simulation: Objects closer (high z) are bigger and brighter
                const scale = this.z * 1.5 // Multiplier

                ctx.fillStyle = `rgba(200, 200, 200, ${this.opacity})`

                // Draw irregular ash shape
                ctx.beginPath()
                ctx.moveTo(0, 0)
                ctx.lineTo(this.size * scale, 0)
                ctx.lineTo(this.size * scale, this.size * scale)
                ctx.fill()

                ctx.restore()
            }
        }

        // Init loop
        const init = () => {
            resize()
            for (let i = 0; i < 400; i++) { // 400 particles
                particles.push(new Particle())
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            particles.forEach(p => {
                p.update()
                p.draw()
            })

            animationFrameId = requestAnimationFrame(animate)
        }

        init()
        animate()

        window.addEventListener('resize', resize)

        return () => {
            window.removeEventListener('resize', resize)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1, // Behind content
                background: 'transparent' // Let CSS radial gradient show through
            }}
        />
    )
}

export default SporeBackground
