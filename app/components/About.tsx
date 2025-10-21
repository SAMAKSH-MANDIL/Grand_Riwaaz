import React from 'react'
import Image from 'next/image'

interface StatData {
  number: string;
  label: string;
}

const About: React.FC = () => {
  const stats: StatData[] = [
    { number: '500+', label: 'Events Organized' },
    { number: '100+', label: 'Happy Couples' },
    { number: '11+', label: 'Cities Covered' }
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Grand Riwaaz</h2>
            <p>
              As a passionate startup dedicated to crafting unforgettable celebrations, we specialize in turning your vision into a grand and luxurious reality. From intimate moments to extravagant affairs, our enthusiastic team ensures every detail reflects elegance, style, and perfection.
            </p>
            <div className="stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat">
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image">
            <img
  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"
  alt="About Us"
  style={{ 
    width: '100%', 
    height: '400px', 
    objectFit: 'cover' 
  }}
/>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
