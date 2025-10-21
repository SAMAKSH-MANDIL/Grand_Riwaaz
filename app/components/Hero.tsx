'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'

interface SlideData {
  src: string;
  alt: string;
}

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const slides: SlideData[] = [
    {
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed',
      alt: 'Wedding 1'
    },
    {
      src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc',
      alt: 'Wedding 2'
    },
    {
      src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866',
      alt: 'Wedding 3'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [slides.length])

  const handleGetStarted = () => {
    const servicesSection = document.getElementById('services')
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="hero">
      <div className="slideshow-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
          >
           <img
  src={slide.src}
  alt={slide.alt}
  style={{ 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover' 
  }}
/>
          </div>
        ))}
      </div>
      
      <div className="hero-content">
        <h1>Grand Riwaaz</h1>
        <p>Shaadi is a Riwaaz, and We make it Grand. <br />
        Transform your special day into an unforgettable celebration with our premium event management services</p>
        <button className="cta-button" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </section>
  )
}

export default Hero
