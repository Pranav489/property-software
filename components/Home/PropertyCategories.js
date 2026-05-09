'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaHome, 
  FaBuilding, 
  FaTractor, 
  FaCrown, 
  FaUsers, 
  FaIndustry,
  FaArrowLeft,
  FaArrowRight
} from 'react-icons/fa'

export default function PropertyCategories() {
  const [hoveredCard, setHoveredCard] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [itemsPerView, setItemsPerView] = useState(1)
  const carouselRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const categories = [
    {
      id: 1,
      title: "Residential",
      subtitle: "Homes, Apartments & Villas",
      description: "Find your dream home from thousands of residential properties. From budget-friendly apartments to luxury villas.",
      icon: <FaHome className="text-4xl md:text-5xl" />,
      bgImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      href: "/residential",
      stats: "2,500+ Properties",
      color: "#d97706"
    },
    {
      id: 2,
      title: "Commercial",
      subtitle: "Offices, Shops & Retail",
      description: "Prime commercial spaces for your business. Offices, retail shops, and industrial spaces in top locations.",
      icon: <FaBuilding className="text-4xl md:text-5xl" />,
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c",
      href: "/commercial",
      stats: "1,200+ Spaces",
      color: "#1a2a3a"
    },
    {
      id: 3,
      title: "Non-Agricultural Land",
      subtitle: "Plots & Investment Lands",
      description: "Investment opportunities in NA plots. Perfect for future construction or long-term investment.",
      icon: <FaTractor className="text-4xl md:text-5xl" />,
      bgImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      href: "/non-agricultural-land",
      stats: "800+ Plots",
      color: "#2d3a4a"
    },
    {
      id: 4,
      title: "Luxury Villas",
      subtitle: "Premium & Luxury Living",
      description: "Exclusive luxury villas with premium amenities. Perfect for high-end living experience.",
      icon: <FaCrown className="text-4xl md:text-5xl" />,
      bgImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227",
      href: "/luxury-villas",
      stats: "300+ Villas",
      color: "#d97706"
    },
    {
      id: 5,
      title: "Co-Living Spaces",
      subtitle: "Shared & PG Accommodation",
      description: "Affordable co-living spaces and PGs for students and working professionals.",
      icon: <FaUsers className="text-4xl md:text-5xl" />,
      bgImage: "https://images.unsplash.com/photo-1554995207-c18c203602cb",
      href: "/co-living",
      stats: "1,000+ Units",
      color: "#1a2a3a"
    },
    {
      id: 6,
      title: "Industrial Land",
      subtitle: "Factories & Warehouses",
      description: "Industrial plots and warehouses for manufacturing and logistics businesses.",
      icon: <FaIndustry className="text-4xl md:text-5xl" />,
      bgImage: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa",
      href: "/industrial",
      stats: "400+ Properties",
      color: "#2d3a4a"
    }
  ]

  // Update items per view based on screen size
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3) // Desktop: 3 items
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2) // Tablet: 2 items
      } else {
        setItemsPerView(1) // Mobile: 1 item
      }
    }

    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const totalSlides = Math.ceil(categories.length / itemsPerView)
  const maxIndex = totalSlides - 1

  // Auto-scroll logic
  useEffect(() => {
    if (isAutoScrolling && totalSlides > 1) {
      autoScrollInterval.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
      }, 5000)
    }
    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }, [isAutoScrolling, maxIndex, totalSlides])

  // Reset current index if itemsPerView changes
  useEffect(() => {
    setCurrentIndex(0)
  }, [itemsPerView])

  // Pause auto-scroll on hover
  const handleMouseEnter = () => {
    setIsAutoScrolling(false)
    if (autoScrollInterval.current) {
      clearInterval(autoScrollInterval.current)
    }
  }

  const handleMouseLeave = () => {
    setIsAutoScrolling(true)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  // Get current visible categories
  const getVisibleCategories = () => {
    const start = currentIndex * itemsPerView
    const end = start + itemsPerView
    return categories.slice(start, end)
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-[#f7fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a] mb-3">
            Explore Property Categories
          </h2>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Discover the perfect property type that matches your requirements
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={carouselRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative"
        >
          {/* Navigation Arrows - Hide on mobile if only 1 slide */}
          {totalSlides > 1 && itemsPerView !== 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-[#d97706] hover:text-white transition-all duration-200 hidden md:block"
                aria-label="Previous"
              >
                <FaArrowLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-[#d97706] hover:text-white transition-all duration-200 hidden md:block"
                aria-label="Next"
              >
                <FaArrowRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Slides */}
          <div className="overflow-hidden">
            <div 
              className="transition-transform duration-500 ease-in-out flex"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className={`grid gap-6 md:gap-8 px-4 md:px-8 ${
                    itemsPerView === 1 ? 'grid-cols-1' : 
                    itemsPerView === 2 ? 'grid-cols-1 md:grid-cols-2' : 
                    'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  }`}>
                    {categories.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((category) => (
                      <Link
                        key={category.id}
                        href={category.href}
                        onMouseEnter={() => setHoveredCard(category.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                        className="group relative block overflow-hidden rounded-2xl shadow-lg transition-all duration-500 hover:shadow-2xl"
                      >
                        {/* Background Image */}
                        <div className="relative h-80 md:h-96 overflow-hidden">
                          <div 
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url(${category.bgImage})` }}
                          >
                            {/* Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 transition-all duration-500 ${
                              hoveredCard === category.id ? 'bg-black/70' : ''
                            }`}></div>
                          </div>

                          {/* Stats Badge */}
                          <div className="absolute top-4 right-4 z-10">
                            <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-semibold text-[#1a2a3a] shadow-lg">
                              {category.stats}
                            </div>
                          </div>

                          {/* Icon */}
                          <div className="absolute top-4 left-4 z-10 text-white drop-shadow-lg">
                            {category.icon}
                          </div>

                          {/* Content */}
                          <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                            <h3 className="font-heading text-xl md:text-2xl font-bold mb-1 transform transition-transform duration-300 group-hover:translate-y-[-4px]">
                              {category.title}
                            </h3>
                            <p className="font-body text-sm md:text-base text-gray-200 mb-2">
                              {category.subtitle}
                            </p>
                            <p className={`font-body text-xs md:text-sm text-gray-300 mb-4 transition-all duration-300 ${
                              hoveredCard === category.id ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 overflow-hidden'
                            }`}>
                              {category.description}
                            </p>
                            <div className="flex items-center gap-2 text-[#d97706] font-semibold text-sm group-hover:gap-3 transition-all">
                              <span>Explore Now</span>
                              <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator - Show on all devices if multiple slides */}
          {totalSlides > 1 && (
            <div className="flex justify-center gap-2 mt-8 md:mt-10">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === index
                      ? 'w-8 h-2 bg-[#d97706]'
                      : 'w-2 h-2 bg-[#cbd5e1] hover:bg-[#d97706]'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* View All Categories Button */}
        <div className="text-center mt-10 md:mt-12">
          <Link
            href="/all-categories"
            className="inline-flex items-center gap-2 bg-white border-2 border-[#d97706] text-[#d97706] font-button font-semibold px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-[#d97706] hover:text-white transition-all duration-300 group"
          >
            <span>View All Categories</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}