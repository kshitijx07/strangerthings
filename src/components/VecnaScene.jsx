import React, { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Tetrahedron, Dodecahedron, Octahedron, Sparkles, Text } from '@react-three/drei'
import * as THREE from 'three'

const DebrisParticle = ({ position, geometry }) => {
    const meshRef = useRef()
    // Random rotation speed
    const rotSpeed = useMemo(() => [
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
    ], [])

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.rotation.x += rotSpeed[0]
            meshRef.current.rotation.y += rotSpeed[1]
            meshRef.current.rotation.z += rotSpeed[2]

            // Float upwards slowly
            meshRef.current.position.y += 0.005
            if (meshRef.current.position.y > 10) {
                meshRef.current.position.y = -10
            }
        }
    })

    // Pick a random geometry component to render
    const debrisTypes = [
        <Octahedron args={[1]} ref={meshRef} position={position} key="1">
            <meshStandardMaterial color="#1a0000" roughness={0.8} />
        </Octahedron>,
        <Dodecahedron args={[0.8]} ref={meshRef} position={position} key="2">
            <meshStandardMaterial color="#0a0000" roughness={0.9} />
        </Dodecahedron>
    ]

    // Deterministic random choice based on position or just random
    const choice = Math.floor(Math.random() * debrisTypes.length)

    return debrisTypes[choice]
}

const Lightning = () => {
    const lightRef = useRef()

    useFrame(({ clock }) => {
        // Random flickering
        if (Math.random() > 0.95) {
            lightRef.current.intensity = 5 + Math.random() * 10
            lightRef.current.position.x = (Math.random() - 0.5) * 20
        } else {
            lightRef.current.intensity = Math.max(0, lightRef.current.intensity - 0.5)
        }
    })

    return <pointLight ref={lightRef} color="#ff0000" distance={50} decay={2} intensity={0} position={[0, 10, -5]} />
}

const VecnaScene = () => {
    const debrisCount = 50
    const particles = useMemo(() => {
        return new Array(debrisCount).fill(0).map(() => ({
            position: [
                (Math.random() - 0.5) * 30, // x
                (Math.random() - 0.5) * 20, // y
                (Math.random() - 0.5) * 15 - 5 // z (push back a bit)
            ]
        }))
    }, [])

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, background: 'black' }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <fog attach="fog" args={['#050000', 5, 25]} />
                <ambientLight intensity={0.1} color="#200000" />

                <Lightning />

                {/* Fill light from below (creepy underlighting) */}
                <spotLight position={[0, -10, 5]} color="#500000" intensity={2} angle={0.5} />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <Text
                        color="#800000"
                        fontSize={3}
                        maxWidth={20}
                        lineHeight={1}
                        letterSpacing={0.05}
                        textAlign="center"
                        font="https://fonts.gstatic.com/s/rubikglitch/v1/i7dXIF1WZ1PzFvR6V2qX1w.woff"
                        anchorX="center"
                        anchorY="middle"
                        position={[0, 0, -10]}
                        fillOpacity={0.3}
                    >
                        THE UPSIDE DOWN
                    </Text>
                </Float>

                {particles.map((p, i) => (
                    <DebrisParticle key={i} position={p.position} />
                ))}

                <Sparkles count={200} scale={20} size={2} color="#ff0000" opacity={0.5} speed={0.5} />
            </Canvas>
        </div>
    )
}

export default VecnaScene
