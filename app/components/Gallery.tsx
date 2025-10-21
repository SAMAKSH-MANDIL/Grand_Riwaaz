'use client'

import React, { useRef, useState, useEffect } from 'react'
import Image from 'next/image'

// Define the hook directly in this file
const useIntersectionObserver = (
  ref: React.RefObject<Element>,
  options: { threshold?: number; rootMargin?: string } = {}
): boolean => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, options)

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [ref, options])

  return isVisible
}

const Gallery: React.FC = () => {
  const galleryRef = useRef<HTMLDivElement>(null)
  const isVisible = useIntersectionObserver(galleryRef, { threshold: 0.1 })

  const galleryImages = [
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a',
    'https://images.unsplash.com/photo-1519741497674-611481863552',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866'
  ]

  return (
    <section className="gallery" ref={galleryRef}>
      <div className="container">
        <h2 className="section-title">Our Gallery</h2>
        <div className="gallery-grid">
          {galleryImages.map((src, index) => (
            <div 
              key={index} 
              className={`gallery-item ${isVisible ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
  src={src}
  alt={`Gallery ${index + 1}`}
  style={{ 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover' 
  }}
/>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
