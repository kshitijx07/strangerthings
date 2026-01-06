import React, { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Icosahedron, Edges, MeshDistortMaterial, Float, Sparkles } from '@react-three/drei'
import gsap from 'gsap'
import './Loader.css'

const GeometricCore = ({ setLoaded }) => {
    const meshRef = useRef(null)
    const materialRef = useRef(null)

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01
            meshRef.current.rotation.z += 0.005
        }
    })

    useEffect(() => {
        // Intro Animation
        gsap.fromTo(meshRef.current.scale,
            { x: 0, y: 0, z: 0 },
            { x: 2, y: 2, z: 2, duration: 2, ease: "elastic.out(1, 0.5)" }
        )
    }, [])

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <Icosahedron args={[1, 0]} ref={meshRef}>
                {/* Crystal-like Material */}
                <MeshDistortMaterial
                    ref={materialRef}
                    color="#ff0000"
                    emissive="#500000"
                    roughness={0.1}
                    metalness={1}
                    distort={0.4}
                    speed={2}
                    wireframe={false}
                />
                {/* Glowing Edges */}
                <Edges
                    scale={1.1}
                    threshold={15} // Display edges only when the angle between faces exceeds this value (degrees)
                    color="#ff4444"
                />
            </Icosahedron>
            {/* Floating Particles around logic */}
            <Sparkles count={50} scale={6} size={4} speed={0.4} opacity={0.5} color="#ff0000" />
        </Float>
    )
}

const Loader = ({ onComplete }) => {
    const containerRef = useRef(null)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        // Simulate Loading Progress
        const tl = gsap.timeline({
            onUpdate: () => {
                // We can drive visual progress here if needed
            },
            onComplete: () => {
                // Exit Sequence
                gsap.to(".loader-text", { opacity: 0, duration: 0.5 })
                gsap.to(".progress-line", { width: "0%", duration: 0.5 })

                // Zoom out / Fade out container
                gsap.to(containerRef.current, {
                    opacity: 0,
                    scale: 1.5,
                    duration: 1,
                    ease: "power4.inOut",
                    onComplete: onComplete
                })
            }
        })

        // Progress Simulation
        tl.to({}, {
            duration: 4, onUpdate: function () {
                setProgress(Math.round(this.progress() * 100))
            }
        })

    }, [onComplete])

    return (
        <div className="loader-container" ref={containerRef}>
            <div className="canvas-wrapper">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color="#ff0000" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0000ff" />
                    <GeometricCore />
                </Canvas>
            </div>

            <div className="loader-overlay">
                <h2 className="loader-title">STRANGER THINGS</h2>
                <div className="loader-status">
                    <span className="loader-text">ESTABLISHING CONNECTION</span>
                    <span className="loader-percentage">{progress}%</span>
                </div>
                <div className="progress-track">
                    <div className="progress-line" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
        </div>
    )
}

export default Loader
