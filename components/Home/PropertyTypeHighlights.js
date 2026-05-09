'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaHome, 
  FaBuilding, 
  FaTractor, 
  FaStore, 
  FaHotel,
  FaWarehouse,
  FaArrowRight,
  FaCheckCircle,
  FaChartLine,
  FaShieldAlt
} from 'react-icons/fa'

export default function PropertyTypeHighlights() {
  const [hoveredType, setHoveredType] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [isInViewport, setIsInViewport] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const sectionRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const propertyTypes = [
    {
      id: 1,
      name: "Residential Plots",
      icon: <FaHome className="text-4xl md:text-5xl" />,
      description: "Build your dream home on your own land. Prime locations with clear titles and legal support.",
      count: "2,500+ Plots",
      priceRange: "₹30 Lakh - ₹5 Cr",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffc?w=600&h=400&fit=crop",
      features: ["Freehold Land", "Legal Verification", "Bank Loan Available", "Ready to Build"],
      growth: "+15% in 2024",
      color: "#d97706",
      bgColor: "#fef3e8",
      href: "/property-type/residential-plots"
    },
    {
      id: 2,
      name: "Farm Land",
      icon: <FaTractor className="text-4xl md:text-5xl" />,
      description: "Agricultural land for farming and investment. Fertile soil with water access.",
      count: "1,200+ Acres",
      priceRange: "₹20 Lakh - ₹2 Cr",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
      features: ["Agricultural Use", "Water Available", "Road Access", "Clear Titles"],
      growth: "+22% in 2024",
      color: "#1a2a3a",
      bgColor: "#e8edf2",
      href: "/property-type/farm-land"
    },
    {
      id: 3,
      name: "Office Spaces",
      icon: <FaBuilding className="text-4xl md:text-5xl" />,
      description: "Commercial office spaces in prime business districts. Perfect for startups and enterprises.",
      count: "3,000+ Spaces",
      priceRange: "₹50 Lakh - ₹10 Cr",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      features: ["Prime Locations", "IT Parks", "Furnished Options", "Parking Available"],
      growth: "+18% in 2024",
      color: "#2d3a4a",
      bgColor: "#e8eef2",
      href: "/property-type/office-spaces"
    },
    {
      id: 4,
      name: "Retail Shops",
      icon: <FaStore className="text-4xl md:text-5xl" />,
      description: "High-footfall retail spaces in shopping complexes and main streets.",
      count: "1,800+ Shops",
      priceRange: "₹40 Lakh - ₹8 Cr",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=400&fit=crop",
      features: ["High Footfall", "Main Road", "Multiple Sizes", "Lease Options"],
      growth: "+12% in 2024",
      color: "#d97706",
      bgColor: "#fef3e8",
      href: "/property-type/retail-shops"
    },
    {
      id: 5,
      name: "Villas & Bungalows",
      icon: <FaHotel className="text-4xl md:text-5xl" />,
      description: "Luxury independent homes in premium gated communities with world-class amenities.",
      count: "900+ Villas",
      priceRange: "₹1.5 Cr - ₹15 Cr",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&h=400&fit=crop",
      features: ["Gated Community", "Private Pool", "Security", "Clubhouse"],
      growth: "+25% in 2024",
      color: "#1a2a3a",
      bgColor: "#e8edf2",
      href: "/property-type/villas"
    },
    {
      id: 6,
      name: "Warehouses",
      icon: <FaWarehouse className="text-4xl md:text-5xl" />,
      description: "Industrial warehouses and godowns for storage and logistics businesses.",
      count: "600+ Warehouses",
      priceRange: "₹80 Lakh - ₹6 Cr",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=600&h=400&fit=crop",
      features: ["Loading Docks", "High Ceilings", "24/7 Security", "Power Backup"],
      growth: "+30% in 2024",
      color: "#2d3a4a",
      bgColor: "#e8eef2",
      href: "/property-type/warehouses"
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
  const totalSlides = Math.ceil(propertyTypes.length / itemsPerView)
  const maxIndex = totalSlides - 1

  // Auto-scroll logic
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

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#f7fafc] to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a] mb-3">
            Explore By Property Type
          </h2>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Find the perfect property type that matches your investment goals
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Desktop/Tablet Carousel View (3 columns) */}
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
                      {propertyTypes.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((type) => (
                        <div
                          key={type.id}
                          onMouseEnter={() => setHoveredType(type.id)}
                          onMouseLeave={() => setHoveredType(null)}
                          className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#e2e8f0] hover:-translate-y-2"
                        >
                          {/* Image Section */}
                          <div className="relative h-40 overflow-hidden">
                            <div 
                              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                              style={{ backgroundImage: `url(${type.image})` }}
                            >
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20"></div>
                            </div>
                            
                            {/* Icon */}
                            <div className="absolute bottom-3 left-3 z-10">
                              <div 
                                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                                style={{ backgroundColor: type.color, color: 'white' }}
                              >
                                {type.icon}
                              </div>
                            </div>

                            {/* Growth Badge */}
                            <div className="absolute top-3 right-3 z-10">
                              <div className="bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                                <FaChartLine className="text-xs" />
                                {type.growth}
                              </div>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-5">
                            <h3 className="font-heading font-bold text-xl text-[#1a2a3a] mb-1">
                              {type.name}
                            </h3>
                            <p className="font-body text-sm text-gray-600 mb-3 leading-relaxed">
                              {type.description}
                            </p>

                            {/* Price Range */}
                            <div className="mb-3 p-2 bg-[#f7fafc] rounded-lg">
                              <p className="font-body text-xs text-gray-500">Price Range</p>
                              <p className="font-heading font-semibold text-sm text-[#d97706]">
                                {type.priceRange}
                              </p>
                            </div>

                            {/* Features */}
                            <div className="space-y-1.5 mb-4">
                              {type.features.slice(0, 3).map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-2">
                                  <FaCheckCircle className="text-[#d97706] text-xs flex-shrink-0" />
                                  <span className="font-body text-xs text-gray-600">
                                    {feature}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between pt-3 border-t border-[#e2e8f0]">
                              <div>
                                <p className="font-body text-xs text-gray-500">Available</p>
                                <p className="font-heading font-bold text-sm text-[#1a2a3a]">
                                  {type.count}
                                </p>
                              </div>
                              <Link
                                href={type.href}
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
              {propertyTypes.map((type) => (
                <div key={type.id} className="w-full flex-shrink-0 px-2">
                  <div className="bg-white rounded-2xl shadow-lg border border-[#e2e8f0] overflow-hidden">
                    {/* Image Section */}
                    <div className="relative h-48 overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${type.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20"></div>
                      </div>
                      
                      <div className="absolute bottom-3 left-3 z-10">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                          style={{ backgroundColor: type.color, color: 'white' }}
                        >
                          {type.icon}
                        </div>
                      </div>

                      <div className="absolute top-3 right-3 z-10">
                        <div className="bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                          <FaChartLine className="text-xs" />
                          {type.growth}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="font-heading font-bold text-xl text-[#1a2a3a] mb-1">
                        {type.name}
                      </h3>
                      <p className="font-body text-sm text-gray-600 mb-3">
                        {type.description}
                      </p>

                      <div className="mb-3 p-2 bg-[#f7fafc] rounded-lg">
                        <p className="font-body text-xs text-gray-500">Price Range</p>
                        <p className="font-heading font-semibold text-sm text-[#d97706]">
                          {type.priceRange}
                        </p>
                      </div>

                      <div className="space-y-1.5 mb-4">
                        {type.features.slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <FaCheckCircle className="text-[#d97706] text-xs flex-shrink-0" />
                            <span className="font-body text-xs text-gray-600">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#e2e8f0]">
                        <div>
                          <p className="font-body text-xs text-gray-500">Available</p>
                          <p className="font-heading font-bold text-sm text-[#1a2a3a]">
                            {type.count}
                          </p>
                        </div>
                        <Link
                          href={type.href}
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
          {propertyTypes.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {propertyTypes.map((_, index) => (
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

        {/* Quick Filters */}
        <div className="mt-10 md:mt-12 flex flex-wrap justify-center gap-3">
          {propertyTypes.map((type) => (
            <Link
              key={type.id}
              href={type.href}
              className="px-4 py-2 bg-white border-2 border-[#e2e8f0] rounded-full text-sm font-body text-[#4a5568] hover:border-[#d97706] hover:text-[#d97706] transition-all duration-200"
            >
              {type.name}
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 md:mt-12 bg-gradient-to-r from-[#d97706] to-[#b65d00] rounded-2xl p-6 md:p-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-left">
              <h4 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
                Not sure what to invest in?
              </h4>
              <p className="font-body text-white/90 text-sm md:text-base">
                Get personalized property recommendations based on your budget and goals
              </p>
            </div>
            <Link
              href="/consultation"
              className="inline-flex items-center gap-2 bg-white text-[#d97706] font-button font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-all duration-300 group whitespace-nowrap"
            >
              <FaShieldAlt className="text-lg" />
              <span>Free Consultation</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}