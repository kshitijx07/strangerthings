import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        const moveCursor = (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: "power2.out"
            });
        };

        window.addEventListener('mousemove', moveCursor);

        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    const cursorStyle = {
        position: 'fixed',
        left: 0,
        top: 0,
        width: '10px',
        height: '10px',
        background: 'red',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        transform: 'translate(-50%, -50%)',
        mixBlendMode: 'difference'
    };

    const followerStyle = {
        position: 'fixed',
        left: 0,
        top: 0,
        width: '40px',
        height: '40px',
        border: '1px solid red',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9998,
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.2s, height 0.2s',
        opacity: 0.6
    };

    return (
        <>
            <div ref={cursorRef} style={cursorStyle} />
            <div ref={followerRef} style={followerStyle} />
        </>
    );
};

export default CustomCursor;
