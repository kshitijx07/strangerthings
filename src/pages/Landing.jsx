import React, { useState } from 'react'
import CharacterWindow from '../components/CharacterWindow'
import Loader from '../components/Loader'
import UpsideDownScene from '../components/UpsideDownScene'
import './Landing.css'

const Landing = () => {
    const [loading, setLoading] = useState(true)

    return (
        <div className="landing">
            {loading && <Loader onComplete={() => setLoading(false)} />}

            {!loading && (
                <>
                    <UpsideDownScene />

                    <h1 className="landing-title">CHOOSE YOUR PATH</h1>
                    <div className="windows-container">
                        <CharacterWindow
                            title="Will / Vecna"
                            baseImage="/images/will1.webp"
                            hoverImage="/images/v1.png"
                            route="/will-vecna"
                        />

                        <CharacterWindow
                            title="Eleven / Mike"
                            baseImage="/images/Eleven.jpeg"
                            hoverImage="/images/mike.jpeg"
                            route="/eleven-mike"
                        />

                        <CharacterWindow
                            title="Lucas / Max"
                            baseImage="/images/Lucas.jpeg"
                            hoverImage="/images/max.jpeg"
                            route="/lucas-max"
                        />
                    </div>
                </>
            )}
        </div>
    )
}

export default Landing
