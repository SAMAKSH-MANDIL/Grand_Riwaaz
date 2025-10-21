'use client'

import React, { useState } from 'react'

const CitySearch: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('')

  const cities = [
  'Ajmer', 'Bhopal', 'Gwalior', 'Indore', 'Jaipur',
  'Jodhpur', 'Khajuraho', 'Orchha', 'Pachmarhi',
  'Udaipur', 'Ujjain'
];

  const handleSearch = () => {
    if (selectedCity) {
      alert(`Searching for events in ${selectedCity}...`)
    } else {
      alert('Please select a city first.')
    }
  }

  return (
    <section className="city-search">
      <div className="container">
        <h2 className="section-title">Find Events in Your City</h2>
        <div className="search-container">
          <select 
            className="city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">Select Your City</option>
            {cities.map((city) => (
              <option key={city} value={city.toLowerCase()}>
                {city}
              </option>
            ))}
          </select>
          <button className="search-btn" onClick={handleSearch}>
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>
    </section>
  )
}

export default CitySearch
