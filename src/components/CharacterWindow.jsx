import React, { useRef } from 'react'
import gsap from 'gsap'
import { useNavigate } from 'react-router-dom'
import './CharacterWindow.css'

const CharacterWindow = ({ title, baseImage, hoverImage, route }) => {
    const windowRef = useRef(null)
    const navigate = useNavigate()

    const handleMouseMove = (e) => {
        const { left, top, width, height } = windowRef.current.getBoundingClientRect()

        // Calculate mouse position relative to center of card (-1 to 1)
        const x = (e.clientX - left - width / 2) / (width / 2)
        const y = (e.clientY - top - height / 2) / (height / 2)

        // Rotate card (inverse)
        gsap.to(windowRef.current, {
            rotateY: x * 15, // Max 15 deg tilt
            rotateX: -y * 15,
            scale: 1.05,
            filter: 'brightness(1.2)',
            duration: 0.5,
            ease: 'power2.out',
            transformPerspective: 1000,
            transformOrigin: "center"
        })

        // Parallax inner content (title)
        gsap.to(windowRef.current.querySelector('.window-overlay'), {
            x: x * 20,
            y: y * 20,
            duration: 0.5,
            ease: 'power2.out'
        })
    }

    const handleMouseLeave = () => {
        gsap.to(windowRef.current, {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            filter: 'brightness(1)',
            duration: 0.5,
            ease: 'power2.out'
        })

        gsap.to(windowRef.current.querySelector('.window-overlay'), {
            x: 0,
            y: 0,
            duration: 0.5
        })
    }

    const handleClick = () => {
        navigate(route)
    }

    return (
        <div
            className="character-window"
            ref={windowRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            style={{ backgroundImage: `url('${baseImage}')` }}
        >
            <div className="window-overlay">
                <h3>{title}</h3>
            </div>

            {/* Reveal effect on hover could be more complex, 
          but for now we simply swap or overlay? 
          Actually user requested hoverImage. 
          Let's make a layer that fades in. */}
            <div
                className="hover-layer"
                style={{ backgroundImage: `url('${hoverImage}')` }}
            />
        </div>
    )
}

export default CharacterWindow
