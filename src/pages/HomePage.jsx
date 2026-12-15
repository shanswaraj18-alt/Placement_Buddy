import React from 'react'
import { useNavigate } from 'react-router-dom'
import HeroSection from '../components/Home/HeroSection'
import SearchBox from '../components/Home/SearchBox'
import ExampleQuestions from '../components/Home/ExampleQuestions'
import './HomePage.css'

function HomePage() {
  const navigate = useNavigate()

  const handleSearchClick = () => {
    navigate('/chat')
  }

  const handleUploadClick = () => {
    navigate('/documents')
  }

  const handleSearch = (searchParams) => {
    console.log('Search initiated with params:', searchParams)
  }

  const handleQuestionClick = (question) => {
    console.log('Question clicked:', question)
  }

  return (
    <div className="home-page">
      <HeroSection 
        onSearchClick={handleSearchClick}
        onUploadClick={handleUploadClick}
      />
      
      <section className="home-search-section" role="region" aria-label="Search section">
        <SearchBox onSearch={handleSearch} />
      </section>

      <ExampleQuestions onQuestionClick={handleQuestionClick} />
    </div>
  )
}

export default HomePage
