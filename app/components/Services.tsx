import React from 'react'

interface ServiceData {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

const Services: React.FC = () => {
  const services: ServiceData[] = [
    {
      icon: 'fas fa-globe',
      title: 'Foreign Weddings',
      description: 'We help foreign clients host grand, exotic and luxurious weddings in India with comprehensive planning & services.',
      features: ['Venue Selection', 'Legal Documentation', 'Cultural Integration', 'Guest Coordination']
    },
    {
      icon: 'fas fa-mountain',
      title: 'Destination Weddings',
      description: 'Create unforgettable memories at India\'s most beautiful destinations with our expert planning, assistance and execution.',
      features: ['Resort Partnerships', 'Travel Arrangements', 'Local Vendors', 'Photography Teams']
    },
    {
      icon: 'fas fa-heart',
      title: 'Local Weddings',
      description: 'Traditional and contemporary local wedding celebrations with attention to every cultural detail and family tradition.',
      features: ['Venue Decoration', 'Catering Services', 'Entertainment', 'Photography & Video']
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our Premium Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
                {/* <button className="nav-link login-btn services-button">
                  Login
                </button> */}
                <button className="cta-button">
                  Explore
                </button>
              </ul>
            </div>

          ))}

        </div>

      </div>
    </section>
  )
}

export default Services
