'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaUserTie, 
  FaHome, 
  FaBuilding, 
  FaChartLine,
  FaArrowRight,
  FaShieldAlt,
  FaCheckCircle,
  FaRegClock,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'

export default function RoleBasedCTA() {
  const [hoveredRole, setHoveredRole] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const autoScrollInterval = useRef(null)

  const roles = [
    {
      id: 1,
      title: "For Buyers & Tenants",
      subtitle: "Find Your Perfect Space",
      description: "Search thousands of properties, schedule virtual tours, and get the best deals tailored to your needs.",
      icon: <FaHome className="text-4xl md:text-5xl" />,
      href: "/buyers",
      buttonText: "Start Searching",
      color: "#d97706",
      bgGradient: "from-orange-500/20 to-orange-600/10",
      features: [
        "5000+ Properties Available",
        "Virtual Tour Option",
        "Best Price Guarantee",
        "Free Consultation"
      ],
      stats: "10,000+ Happy Buyers"
    },
    {
      id: 2,
      title: "For Sellers & Owners",
      subtitle: "Sell Your Property Fast",
      description: "List your property, get instant valuation, and connect with genuine buyers. No hidden charges.",
      icon: <FaBuilding className="text-4xl md:text-5xl" />,
      href: "/sellers",
      buttonText: "List Property",
      color: "#1a2a3a",
      bgGradient: "from-gray-700/20 to-gray-800/10",
      features: [
        "Free Property Listing",
        "Instant Valuation",
        "Verified Buyers Only",
        "Quick Documentation"
      ],
      stats: "₹5000 Cr+ Properties Sold"
    },
    {
      id: 3,
      title: "For Builders & Dealers",
      subtitle: "Grow Your Business",
      description: "Showcase your projects, reach millions of potential buyers, and get exclusive business insights.",
      icon: <FaUserTie className="text-4xl md:text-5xl" />,
      href: "/builders",
      buttonText: "Partner With Us",
      color: "#2d3a4a",
      bgGradient: "from-blue-700/20 to-blue-800/10",
      features: [
        "Bulk Project Listing",
        "Lead Generation",
        "Analytics Dashboard",
        "Priority Support"
      ],
      stats: "500+ Trusted Builders"
    },
    {
      id: 4,
      title: "For Investors",
      subtitle: "High ROI Opportunities",
      description: "Discover profitable investment opportunities in residential, commercial, and agricultural land.",
      icon: <FaChartLine className="text-4xl md:text-5xl" />,
      href: "/investors",
      buttonText: "Explore Investments",
      color: "#d97706",
      bgGradient: "from-green-500/20 to-green-600/10",
      features: [
        "Market Insights",
        "ROI Calculator",
        "Legal Assistance",
        "Portfolio Management"
      ],
      stats: "35% Avg. Returns"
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

  const totalSlides = roles.length
  const maxIndex = totalSlides - 1

  // Auto-scroll logic (only on mobile)
  useEffect(() => {
    if (isMobile && isAutoScrolling && totalSlides > 1) {
      autoScrollInterval.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
      }, 5000)
    }
    return () => {
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }, [isMobile, isAutoScrolling, maxIndex, totalSlides])

  const handleMouseEnter = () => {
    if (isMobile) {
      setIsAutoScrolling(false)
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }

  const handleMouseLeave = () => {
    if (isMobile) {
      setIsAutoScrolling(true)
    }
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

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#f7fafc] to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a] mb-3">
            Who We Serve
          </h2>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Tailored solutions for every real estate need
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Desktop Grid View (hidden on mobile) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {roles.map((role) => (
            <div
              key={role.id}
              onMouseEnter={() => setHoveredRole(role.id)}
              onMouseLeave={() => setHoveredRole(null)}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#e2e8f0] hover:-translate-y-2"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${role.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative p-6 md:p-7">
                {/* Icon */}
                <div 
                  className="inline-flex p-3 rounded-xl mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${role.color}15`, color: role.color }}
                >
                  {role.icon}
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl md:text-2xl text-[#1a2a3a] mb-2">
                  {role.title}
                </h3>
                
                {/* Subtitle */}
                <p className="font-heading font-semibold text-sm text-[#d97706] mb-3">
                  {role.subtitle}
                </p>
                
                {/* Description */}
                <p className="font-body text-[#4a5568] text-sm mb-5 leading-relaxed">
                  {role.description}
                </p>

                {/* Features List */}
                <div className="space-y-2 mb-6">
                  {role.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <FaCheckCircle className="text-[#d97706] text-xs flex-shrink-0" />
                      <span className="font-body text-xs md:text-sm text-gray-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stats Badge */}
                <div className="mb-5 p-2 bg-[#f7fafc] rounded-lg border border-[#e2e8f0]">
                  <p className="font-body text-xs text-center text-[#1a2a3a] font-semibold">
                    {role.stats}
                  </p>
                </div>

                {/* CTA Button */}
                <Link
                  href={role.href}
                  className="inline-flex items-center justify-between w-full gap-2 bg-white border-2 border-[#d97706] text-[#d97706] font-button font-semibold px-5 py-2.5 rounded-lg hover:bg-[#d97706] hover:text-white transition-all duration-300 group-hover:gap-3"
                >
                  <span>{role.buttonText}</span>
                  <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel View (visible only on mobile) */}
        <div 
          className="md:hidden relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleMouseEnter}
          onTouchEnd={handleMouseLeave}
        >
          {/* Navigation Arrows */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20 bg-white shadow-lg rounded-full p-1.5 hover:bg-[#d97706] hover:text-white transition-all duration-200"
                aria-label="Previous"
              >
                <FaChevronLeft className="w-4 h-4" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20 bg-white shadow-lg rounded-full p-1.5 hover:bg-[#d97706] hover:text-white transition-all duration-200"
                aria-label="Next"
              >
                <FaChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Slides */}
          <div className="overflow-hidden px-6">
            <div 
              className="transition-transform duration-500 ease-in-out flex"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {roles.map((role) => (
                <div key={role.id} className="w-full flex-shrink-0 px-2">
                  <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#e2e8f0]">
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${role.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                    
                    {/* Content */}
                    <div className="relative p-6">
                      {/* Icon */}
                      <div 
                        className="inline-flex p-3 rounded-xl mb-5 transition-all duration-300"
                        style={{ backgroundColor: `${role.color}15`, color: role.color }}
                      >
                        {role.icon}
                      </div>

                      {/* Title */}
                      <h3 className="font-heading font-bold text-xl text-[#1a2a3a] mb-2">
                        {role.title}
                      </h3>
                      
                      {/* Subtitle */}
                      <p className="font-heading font-semibold text-sm text-[#d97706] mb-3">
                        {role.subtitle}
                      </p>
                      
                      {/* Description */}
                      <p className="font-body text-[#4a5568] text-sm mb-5 leading-relaxed">
                        {role.description}
                      </p>

                      {/* Features List */}
                      <div className="space-y-2 mb-6">
                        {role.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <FaCheckCircle className="text-[#d97706] text-xs flex-shrink-0" />
                            <span className="font-body text-xs text-gray-600">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Stats Badge */}
                      <div className="mb-5 p-2 bg-[#f7fafc] rounded-lg border border-[#e2e8f0]">
                        <p className="font-body text-xs text-center text-[#1a2a3a] font-semibold">
                          {role.stats}
                        </p>
                      </div>

                      {/* CTA Button */}
                      <Link
                        href={role.href}
                        className="inline-flex items-center justify-between w-full gap-2 bg-white border-2 border-[#d97706] text-[#d97706] font-button font-semibold px-5 py-2.5 rounded-lg hover:bg-[#d97706] hover:text-white transition-all duration-300"
                      >
                        <span>{role.buttonText}</span>
                        <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          {totalSlides > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === index
                      ? 'w-6 h-2 bg-[#d97706]'
                      : 'w-2 h-2 bg-[#cbd5e1] hover:bg-[#d97706]'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[#e2e8f0]">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
            <div className="flex items-center gap-3">
              <FaShieldAlt className="text-[#d97706] text-2xl" />
              <div>
                <p className="font-heading font-bold text-[#1a2a3a] text-sm">RERA Registered</p>
                <p className="font-body text-xs text-gray-500">Trusted Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaRegClock className="text-[#d97706] text-2xl" />
              <div>
                <p className="font-heading font-bold text-[#1a2a3a] text-sm">24/7 Support</p>
                <p className="font-body text-xs text-gray-500">Dedicated Assistance</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-[#d97706] text-2xl" />
              <div>
                <p className="font-heading font-bold text-[#1a2a3a] text-sm">100% Verified</p>
                <p className="font-body text-xs text-gray-500">Properties & Builders</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 md:mt-12 bg-gradient-to-r from-[#1a2a3a] to-[#2d3a4a] rounded-2xl p-6 md:p-8 text-center">
          <h4 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
            Not sure which category fits you?
          </h4>
          <p className="font-body text-gray-300 mb-4 text-sm md:text-base">
            Talk to our real estate expert and get personalized guidance
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-6 py-2.5 rounded-lg hover:bg-[#b65d00] transition-all duration-300"
          >
            Schedule a Free Consultation
            <FaArrowRight className="text-sm" />
          </Link>
        </div>
      </div>
    </section>
  )
}