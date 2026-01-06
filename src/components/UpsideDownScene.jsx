import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const AshParticles = (props) => {
    const ref = useRef()

    // Generate 5000 random particles
    const [positions, opacity] = useMemo(() => {
        const positions = new Float32Array(5000 * 3)
        const opacity = new Float32Array(5000)

        for (let i = 0; i < 5000; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 50 // x
            positions[i * 3 + 1] = (Math.random() - 0.5) * 50 // y
            positions[i * 3 + 2] = (Math.random() - 0.5) * 50 // z
            opacity[i] = Math.random()
        }

        return [positions, opacity]
    }, [])

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 50
        ref.current.rotation.y -= delta / 60
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={positions} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#aaaaaa"
                    size={0.05}
                    sizeAttenuation={true}
                    depthWrite={false}
                    opacity={0.6}
                />
            </Points>
        </group>
    )
}

const UpsideDownScene = () => {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 1] }}>
                <color attach="background" args={['#050505']} />
                <fog attach="fog" args={['#050505', 5, 20]} />
                <AshParticles />
                <ambientLight intensity={0.5} />
            </Canvas>
        </div>
    )
}

export default UpsideDownScene
