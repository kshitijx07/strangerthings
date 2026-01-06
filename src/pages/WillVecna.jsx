import React from 'react'
import Hero from "../components/Hero"
import VecnaScene from '../components/VecnaScene'

const WillVecna = () => {
    return (
        <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
            <VecnaScene />

            {/* Hero sits on top, we pass empty baseImage so 3D shows through or assume Hero handles it */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                <div style={{ pointerEvents: 'auto', width: '100%', height: '100%' }}>
                    <Hero
                        baseImage="/images/will1.webp"
                        revealImage="/images/v1.png"
                        titleLeft="STRANGER THINGS"
                        titleRight="The Mind Flayer"
                    />
                </div>
            </div>
        </div>
    )
}

export default WillVecna
