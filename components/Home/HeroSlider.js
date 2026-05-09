'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [searchType, setSearchType] = useState('buy')
  const [propertyType, setPropertyType] = useState('residential')
  const [location, setLocation] = useState('')
  const [budget, setBudget] = useState('')

  const slides = [
    {
      id: 1,
      title: "Find Your Dream Property",
      subtitle: "Luxury homes, commercial spaces & investment lands",
      bgImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      mobileBgImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      ctaText: "Explore Properties",
      ctaLink: "/buy"
    },
    {
      id: 2,
      title: "Commercial Spaces for Business",
      subtitle: "Prime locations | High ROI | Flexible options",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c",
      mobileBgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c",
      ctaText: "View Commercial",
      ctaLink: "/commercial"
    },
    {
      id: 3,
      title: "Agricultural & Non-Agricultural Land",
      subtitle: "Investment opportunities | Clear titles | Legal support",
      bgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      mobileBgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      ctaText: "Explore Lands",
      ctaLink: "/plots"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    console.log({ searchType, propertyType, location, budget })
  }

  return (
    <div className="relative w-full overflow-hidden">
      
      {/* Slides */}
      <div className="relative h-[400px] md:h-[500px] lg:h-[550px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bgImage})` }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative h-full flex items-center justify-center text-center px-4">
              <div className="max-w-4xl mx-auto">
                <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 animate-fadeInUp">
                  {slide.title}
                </h1>
                <p className="font-body text-sm sm:text-base md:text-lg text-gray-200 mb-5 animate-fadeInUp animation-delay-200">
                  {slide.subtitle}
                </p>
                <Link
                  href={slide.ctaLink}
                  className="inline-block bg-[#d97706] text-white font-button font-semibold px-5 py-2 md:px-6 md:py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-200 hover:scale-105 animate-fadeInUp animation-delay-400 text-sm md:text-base"
                >
                  {slide.ctaText} →
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-all duration-200"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-all duration-200"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                currentSlide === index
                  ? 'w-8 h-2 bg-[#d97706]'
                  : 'w-2 h-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white shadow-xl z-20 relative">
        <div className="max-w-6xl mx-auto px-4 py-6 md:py-8">
          <form onSubmit={handleSearch}>
            {/* Tabs */}
            <div className="flex flex-wrap gap-1 md:gap-2 mb-6 border-b border-[#e2e8f0]">
              {['buy', 'rent', 'commercial', 'plots'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSearchType(type)}
                  className={`px-3 md:px-4 py-2 font-button font-semibold capitalize text-sm md:text-base transition-colors ${
                    searchType === type
                      ? 'text-[#d97706] border-b-2 border-[#d97706]'
                      : 'text-[#4a5568] hover:text-[#d97706]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="px-3 md:px-4 py-2.5 md:py-3 border border-[#e2e8f0] rounded-lg font-body text-[#1a2a3a] focus:outline-none focus:border-[#d97706] transition-colors text-sm md:text-base"
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="agricultural">Agricultural Land</option>
                <option value="non-agricultural">Non-Agricultural Land</option>
              </select>

              <input
                type="text"
                placeholder="Location (City, Area)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="px-3 md:px-4 py-2.5 md:py-3 border border-[#e2e8f0] rounded-lg font-body text-[#1a2a3a] focus:outline-none focus:border-[#d97706] transition-colors text-sm md:text-base"
              />

              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="px-3 md:px-4 py-2.5 md:py-3 border border-[#e2e8f0] rounded-lg font-body text-[#1a2a3a] focus:outline-none focus:border-[#d97706] transition-colors text-sm md:text-base"
              >
                <option value="">Budget Range</option>
                <option value="0-50lakh">₹0 - ₹50 Lakh</option>
                <option value="50lakh-1cr">₹50 Lakh - ₹1 Cr</option>
                <option value="1cr-2cr">₹1 Cr - ₹2 Cr</option>
                <option value="2cr-5cr">₹2 Cr - ₹5 Cr</option>
                <option value="5cr+">₹5 Cr+</option>
              </select>

              <button
                type="submit"
                className="bg-[#1a2a3a] text-white font-button font-semibold px-4 md:px-6 py-2.5 md:py-3 rounded-lg hover:bg-[#2d3a4a] transition-all duration-200 text-sm md:text-base"
              >
                Search Properties
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}