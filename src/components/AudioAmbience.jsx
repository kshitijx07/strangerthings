import React, { useEffect, useRef, useState } from 'react';

const AudioAmbience = () => {
    // State now explicitly tracks if audio is PLAYING (unmuted)
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const heartbeatRef = useRef(null);

    useEffect(() => {
        // Initialize Audio objects
        audioRef.current = new Audio('/audio/stranger_things_theme.mp3');
        audioRef.current.loop = true;
        audioRef.current.volume = 0.4;

        heartbeatRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/212/212-preview.mp3');
        heartbeatRef.current.loop = true;
        heartbeatRef.current.volume = 0.5;

        // Function to attempt playback
        const tryPlay = async () => {
            try {
                await audioRef.current.play();
                // If successful, update state
                setIsPlaying(true);
            } catch (err) {
                console.log("Autoplay blocked, waiting for user interaction:", err);
                setIsPlaying(false);
                // If blocked, we can add a one-time global click listener to start audio
                const enableAudio = () => {
                    audioRef.current.play();
                    setIsPlaying(true);
                    window.removeEventListener('click', enableAudio);
                    window.removeEventListener('keydown', enableAudio);
                };
                window.addEventListener('click', enableAudio);
                window.addEventListener('keydown', enableAudio);
            }
        };

        tryPlay();

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null; // Clean up ref
            }
            if (heartbeatRef.current) {
                heartbeatRef.current.pause();
                heartbeatRef.current = null;
            }
        };
    }, []);

    const toggleAudio = () => {
        if (!audioRef.current) return;

        if (audioRef.current.paused) {
            audioRef.current.play()
                .then(() => setIsPlaying(true))
                .catch(e => console.error("Play failed:", e));
        } else {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    return (
        <button
            onClick={toggleAudio}
            style={{
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                background: 'rgba(5, 5, 5, 0.8)',
                backdropFilter: 'blur(10px)',
                color: isPlaying ? '#ff4444' : '#666',
                border: isPlaying ? '1px solid #ff4444' : '1px solid #333',
                padding: '12px 24px',
                borderRadius: '0px',
                zIndex: 1000,
                cursor: 'pointer',
                fontFamily: 'var(--f-tech)',
                fontSize: '11px',
                letterSpacing: '2px',
                transition: 'all 0.4s cubic-bezier(0.19, 1, 0.22, 1)',
                boxShadow: isPlaying ? '0 0 20px rgba(255, 0, 0, 0.2)' : 'none',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#ff0000';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(255, 0, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isPlaying ? '#ff4444' : '#333';
                e.currentTarget.style.boxShadow = isPlaying ? '0 0 20px rgba(255, 0, 0, 0.2)' : 'none';
            }}
        >
            <span style={{ fontSize: '1.2em' }}>{isPlaying ? "🔊" : "🔇"}</span>
            {isPlaying ? "SYSTEM_AUDIO: ON" : "SYSTEM_AUDIO: OFF"}
        </button>
    );
};

export default AudioAmbience;
