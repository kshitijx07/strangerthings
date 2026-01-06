import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Hero.css'
import Navbar from './Navbar'

const Hero = ({ baseImage, revealImage, titleLeft = "STRANGER", titleRight = "THINGS" }) => {
  const heroRef = useRef(null)
  const revealRef = useRef(null)
  const contentRef = useRef(null)

  // Audio refs (placeholders)
  // const ambientRef = useRef(new Audio('/audio/ambient_hum.mp3'))

  useEffect(() => {
    const hero = heroRef.current
    const reveal = revealRef.current
    const content = contentRef.current

    // GSAP Setup
    const ctx = gsap.context(() => {
      // 0. Intro Sequence (Cinematic)
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Initial States
      gsap.set(".st-title", { y: 150, opacity: 0, scale: 0.95, filter: "blur(10px)" });
      gsap.set(".left p, .right p", { y: 20, opacity: 0 });
      gsap.set(".st-btn", { scale: 0.8, opacity: 0 });
      gsap.set(hero, { scale: 1.1 }); // Start slightly zoomed in

      // Animation Flow
      tl.to(hero, {
        scale: 1,
        duration: 3,
        ease: "power2.inOut",
        force3D: true
      }, 0)

        .to(".st-title", {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 2.5,
          stagger: 0.2,
          ease: "expo.out"
        }, 0.5)

        .to(".left p, .right p", {
          y: 0,
          opacity: 0.8,
          duration: 1.5,
          stagger: 0.1
        }, 1.5)

        .to(".st-btn", {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "elastic.out(1, 0.7)"
        }, 2)

      // 1. Background Breathing (Subtle Loop)
      gsap.to(hero, {
        scale: 1.05,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // 2. Mouse Parallax (Cinematic Tilt)
      const parallax = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        gsap.to(".st-title", { x: x * 1.5, y: y * 0.5, duration: 1, ease: "power2.out" });
        gsap.to(".st-desc, .st-text", { x: x * 0.5, y: y * 1.5, duration: 1, ease: "power2.out" });

        // Reveal mask logic
        if (revealRef.current) {
          gsap.to(revealRef.current, {
            '--x': `${e.clientX}px`,
            '--y': `${e.clientY}px`,
            duration: 0.2
          });
        }
      };

      window.addEventListener("mousemove", parallax);

      // Cleanup
      return () => {
        window.removeEventListener("mousemove", parallax);
      }
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      className="hero"
      ref={heroRef}
      style={{ backgroundImage: baseImage ? `url('${baseImage}')` : 'none', backgroundColor: 'transparent' }}
    >
      <div style={{ position: 'absolute', top: 0, width: '100%', zIndex: 100 }}>
        <Navbar />
      </div>

      {/* The Reveal Layer - Masked via CSS variables set by GSAP */}
      <div
        className="fire-reveal active"
        ref={revealRef}
        style={{
          // Initial vars (will be overwritten by GSAP)
          '--x': '50%',
          '--y': '50%',
          backgroundImage: `url('${revealImage}')`
        }}
      >
      </div>

      <div className="hero-content" ref={contentRef}>
        <div className="left">
          <h1 className="st-title">
            {titleLeft}
          </h1>
          <p className="st-desc">
            When the lights begin to flicker and reality bends,
            a hidden world awakens beneath Hawkins.
            Some doors, once opened, can never be closed.
          </p>
          <button className="st-btn">
            Enter the Upside Down
          </button>
        </div>

        <div className="right">
          <h1 className="st-title" style={{ fontSize: '3.5rem' }}>{titleRight}</h1>
          <p className="st-text">
            Shadows creep from another dimension, consuming everything in their path.
            Unravel the mystery and face the darkness head-on.
            Will you survive the terror of the Upside Down?
          </p>
        </div>
      </div>
    </div>
  )
}

export default Hero
