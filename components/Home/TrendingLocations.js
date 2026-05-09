'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaMapMarkerAlt, 
  FaBuilding, 
  FaHome, 
  FaStore,
  FaArrowRight,
  FaStar,
  FaTrendUp,
  FaHeart,
  FaRegHeart
} from 'react-icons/fa'
import { MdTrendingUp } from 'react-icons/md'

export default function TrendingLocations() {
  const [hoveredLocation, setHoveredLocation] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [isInViewport, setIsInViewport] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [likedLocations, setLikedLocations] = useState([])
  const sectionRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const locations = [
    {
      id: 1,
      name: "Mumbai",
      area: "Maharashtra",
      propertyCount: 2840,
      avgPrice: "₹1.8 Cr",
      growth: "+12.5%",
      image: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "Luxury"],
      trending: true,
      rating: 4.8,
      popularAreas: ["Andheri", "Bandra", "Powai", "Juhu"],
      color: "#d97706"
    },
    {
      id: 2,
      name: "Delhi NCR",
      area: "NCR Region",
      propertyCount: 2350,
      avgPrice: "₹1.5 Cr",
      growth: "+10.2%",
      image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "Plots"],
      trending: true,
      rating: 4.6,
      popularAreas: ["Gurgaon", "Noida", "South Delhi", "Faridabad"],
      color: "#1a2a3a"
    },
    {
      id: 3,
      name: "Bangalore",
      area: "Karnataka",
      propertyCount: 3120,
      avgPrice: "₹1.2 Cr",
      growth: "+15.3%",
      image: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "Co-living"],
      trending: true,
      rating: 4.7,
      popularAreas: ["Whitefield", "Koramangala", "Indiranagar", "Electronic City"],
      color: "#2d3a4a"
    },
    {
      id: 4,
      name: "Pune",
      area: "Maharashtra",
      propertyCount: 1890,
      avgPrice: "₹85 Lakh",
      growth: "+11.8%",
      image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=600&h=400&fit=crop",
      types: ["Residential", "Plots", "Luxury"],
      trending: false,
      rating: 4.5,
      popularAreas: ["Hinjewadi", "Kharadi", "Viman Nagar", "Baner"],
      color: "#d97706"
    },
    {
      id: 5,
      name: "Hyderabad",
      area: "Telangana",
      propertyCount: 1760,
      avgPrice: "₹95 Lakh",
      growth: "+14.2%",
      image: "https://images.unsplash.com/photo-1589227365027-cc8edb86ba93?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "IT Hubs"],
      trending: true,
      rating: 4.6,
      popularAreas: ["Hitech City", "Gachibowli", "Madhapur", "Kokapet"],
      color: "#1a2a3a"
    },
    {
      id: 6,
      name: "Chennai",
      area: "Tamil Nadu",
      propertyCount: 1540,
      avgPrice: "₹75 Lakh",
      growth: "+9.5%",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "Industrial"],
      trending: false,
      rating: 4.4,
      popularAreas: ["OMR", "Porur", "Velachery", "Anna Nagar"],
      color: "#2d3a4a"
    },
    {
      id: 7,
      name: "Ahmedabad",
      area: "Gujarat",
      propertyCount: 1280,
      avgPrice: "₹65 Lakh",
      growth: "+13.1%",
      image: "https://images.unsplash.com/photo-1612375174495-0e72a5d7c185?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "Affordable"],
      trending: true,
      rating: 4.5,
      popularAreas: ["SG Highway", "Prahlad Nagar", "Bopal", "Satellite"],
      color: "#d97706"
    },
    {
      id: 8,
      name: "Kolkata",
      area: "West Bengal",
      propertyCount: 1120,
      avgPrice: "₹55 Lakh",
      growth: "+8.7%",
      image: "https://images.unsplash.com/photo-1557264306-b977e2f45cfb?w=600&h=400&fit=crop",
      types: ["Residential", "Commercial", "Heritage"],
      trending: false,
      rating: 4.3,
      popularAreas: ["New Town", "Salt Lake", "Rajarhat", "Tollygunge"],
      color: "#1a2a3a"
    }
  ]

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Check if section is in viewport for auto-scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting)
      },
      {
        threshold: 0.3
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const itemsPerView = isMobile ? 1 : 3
  const totalSlides = Math.ceil(locations.length / itemsPerView)
  const maxIndex = totalSlides - 1

  // Auto-scroll logic for desktop (3 items) and mobile (1 item) when in viewport
  useEffect(() => {
    if (isInViewport && isAutoScrolling && totalSlides > 1) {
      autoScrollInterval.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
      }, 5000)
    } else {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }, [isInViewport, isAutoScrolling, maxIndex, totalSlides])

  const handleMouseEnter = () => {
    if (isInViewport) {
      setIsAutoScrolling(false)
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }

  const handleMouseLeave = () => {
    if (isInViewport) {
      setIsAutoScrolling(true)
    }
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const toggleLike = (id) => {
    setLikedLocations(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#f7fafc] to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <div className="flex justify-center items-center gap-2 mb-3">
            <MdTrendingUp className="text-[#d97706] text-2xl" />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a]">
              Trending Locations
            </h2>
          </div>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Discover the most sought-after real estate hotspots in India
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Desktop/Tablet Grid View (3 columns) */}
        <div className="hidden md:block">
          <div 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="overflow-hidden">
              <div 
                className="transition-transform duration-500 ease-in-out flex"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-3 gap-6 px-4">
                      {locations.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((location) => (
                        <div
                          key={location.id}
                          onMouseEnter={() => setHoveredLocation(location.id)}
                          onMouseLeave={() => setHoveredLocation(null)}
                          className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden hover:-translate-y-2"
                        >
                          {/* Image Container */}
                          <div className="relative h-48 overflow-hidden">
                            <div 
                              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                              style={{ backgroundImage: `url(${location.image})` }}
                            >
                              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all"></div>
                            </div>
                            
                            {/* Trending Badge */}
                            {location.trending && (
                              <div className="absolute top-3 left-3 z-10 bg-[#d97706] text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                                <FaStar className="text-white text-xs" />
                                Trending
                              </div>
                            )}
                            
                            {/* Like Button */}
                            <button
                              onClick={() => toggleLike(location.id)}
                              className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                            >
                              {likedLocations.includes(location.id) ? (
                                <FaHeart className="text-red-500" />
                              ) : (
                                <FaRegHeart className="text-gray-600" />
                              )}
                            </button>
                          </div>

                          {/* Content */}
                          <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-heading font-bold text-xl text-[#1a2a3a]">
                                  {location.name}
                                </h3>
                                <p className="font-body text-sm text-gray-500">
                                  {location.area}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="font-heading font-bold text-[#d97706]">
                                  {location.avgPrice}
                                </p>
                                <p className="font-body text-xs text-green-600">
                                  {location.growth}
                                </p>
                              </div>
                            </div>

                            {/* Property Types */}
                            <div className="flex flex-wrap gap-2 mb-3">
                              {location.types.map((type, idx) => (
                                <span key={idx} className="text-xs px-2 py-1 bg-[#f7fafc] rounded-full text-gray-600">
                                  {type}
                                </span>
                              ))}
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex items-center gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar key={i} className={`text-xs ${i < Math.floor(location.rating) ? 'text-[#d97706]' : 'text-gray-300'}`} />
                                ))}
                              </div>
                              <span className="font-body text-xs text-gray-500">
                                ({location.rating})
                              </span>
                            </div>

                            {/* Popular Areas */}
                            <div className="mb-4">
                              <p className="font-body text-xs text-gray-500 mb-2">Popular Areas:</p>
                              <div className="flex flex-wrap gap-1">
                                {location.popularAreas.slice(0, 3).map((area, idx) => (
                                  <span key={idx} className="text-xs text-gray-600 bg-[#f7fafc] px-2 py-0.5 rounded">
                                    {area}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Property Count */}
                            <div className="flex items-center justify-between pt-3 border-t border-[#e2e8f0]">
                              <div className="flex items-center gap-2">
                                <FaBuilding className="text-[#d97706] text-sm" />
                                <span className="font-body text-sm text-gray-600">
                                  {location.propertyCount}+ Properties
                                </span>
                              </div>
                              <Link
                                href={`/location/${location.name.toLowerCase()}`}
                                className="inline-flex items-center gap-1 text-[#d97706] font-button font-semibold text-sm hover:gap-2 transition-all"
                              >
                                Explore
                                <FaArrowRight className="text-xs" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            {totalSlides > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      currentIndex === index
                        ? 'w-8 h-2 bg-[#d97706]'
                        : 'w-2 h-2 bg-[#cbd5e1] hover:bg-[#d97706]'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Carousel View */}
        <div 
          className="md:hidden relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleMouseEnter}
          onTouchEnd={handleMouseLeave}
        >
          <div className="overflow-hidden px-2">
            <div 
              className="transition-transform duration-500 ease-in-out flex"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {locations.map((location) => (
                <div key={location.id} className="w-full flex-shrink-0 px-2">
                  <div className="bg-white rounded-2xl shadow-lg border border-[#e2e8f0] overflow-hidden">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${location.image})` }}
                      >
                        <div className="absolute inset-0 bg-black/30"></div>
                      </div>
                      
                      {location.trending && (
                        <div className="absolute top-3 left-3 z-10 bg-[#d97706] text-white px-2 py-1 rounded-lg text-xs font-semibold">
                          🔥 Trending
                        </div>
                      )}
                      
                      <button
                        onClick={() => toggleLike(location.id)}
                        className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                      >
                        {likedLocations.includes(location.id) ? (
                          <FaHeart className="text-red-500" />
                        ) : (
                          <FaRegHeart className="text-gray-600" />
                        )}
                      </button>

                      <div className="absolute bottom-3 left-3 z-10 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                        <p className="font-heading font-bold text-white text-lg">
                          {location.avgPrice}
                        </p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-heading font-bold text-xl text-[#1a2a3a]">
                            {location.name}
                          </h3>
                          <p className="font-body text-sm text-gray-500">
                            {location.area}
                          </p>
                        </div>
                        <p className="font-body text-sm text-green-600 font-semibold">
                          {location.growth}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        {location.types.map((type, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 bg-[#f7fafc] rounded-full text-gray-600">
                            {type}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className={`text-xs ${i < Math.floor(location.rating) ? 'text-[#d97706]' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="font-body text-xs text-gray-500">
                          ({location.rating})
                        </span>
                      </div>

                      <div className="mb-4">
                        <p className="font-body text-xs text-gray-500 mb-2">Popular Areas:</p>
                        <div className="flex flex-wrap gap-1">
                          {location.popularAreas.slice(0, 3).map((area, idx) => (
                            <span key={idx} className="text-xs text-gray-600 bg-[#f7fafc] px-2 py-0.5 rounded">
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#e2e8f0]">
                        <div className="flex items-center gap-2">
                          <FaBuilding className="text-[#d97706] text-sm" />
                          <span className="font-body text-sm text-gray-600">
                            {location.propertyCount}+ Properties
                          </span>
                        </div>
                        <Link
                          href={`/location/${location.name.toLowerCase()}`}
                          className="inline-flex items-center gap-1 bg-[#d97706] text-white px-4 py-2 rounded-lg font-button font-semibold text-sm hover:bg-[#b65d00] transition-all"
                        >
                          Explore
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          {locations.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {locations.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === index
                      ? 'w-6 h-2 bg-[#d97706]'
                      : 'w-2 h-2 bg-[#cbd5e1] hover:bg-[#d97706]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10 md:mt-12">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 bg-white border-2 border-[#d97706] text-[#d97706] font-button font-semibold px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-[#d97706] hover:text-white transition-all duration-300 group"
          >
            <span>View All Locations</span>
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}