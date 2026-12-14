import React from 'react'
import { useNavigate } from 'react-router-dom'
import HeroSection from '../components/Home/HeroSection'
import './HomePage.css'

function HomePage() {
  const navigate = useNavigate()

  const handleSearchClick = () => {
    navigate('/chat')
  }

  const handleUploadClick = () => {
    navigate('/documents')
  }

  return (
    <div className="home-page">
      <HeroSection 
        onSearchClick={handleSearchClick}
        onUploadClick={handleUploadClick}
      />
    </div>
  )
}

export default HomePage
