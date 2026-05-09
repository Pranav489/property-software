'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaSearch, 
  FaHandshake, 
  FaKey, 
  FaRegBuilding,
  FaArrowRight,
  FaCheckCircle,
  FaRegClock,
  FaShieldAlt
} from 'react-icons/fa'

export default function HowItWorks() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [isInViewport, setIsInViewport] = useState(false)
  const sectionRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const steps = [
    {
      id: 1,
      title: "Search & Discover",
      subtitle: "Find Your Perfect Match",
      description: "Browse through thousands of properties using our smart filters. Search by location, budget, property type, and more.",
      icon: <FaSearch className="text-4xl md:text-5xl" />,
      color: "#d97706",
      bgColor: "#fef3e8",
      details: [
        "Advanced search filters",
        "Save favorite searches",
        "Get email alerts",
        "Compare properties"
      ],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffc?w=600&h=400&fit=crop",
      duration: "5 mins"
    },
    {
      id: 2,
      title: "Connect & Verify",
      subtitle: "Talk to Experts",
      description: "Connect with verified builders, dealers, or owners. Schedule site visits and get all your questions answered.",
      icon: <FaHandshake className="text-4xl md:text-5xl" />,
      color: "#1a2a3a",
      bgColor: "#e8edf2",
      details: [
        "Verified partners only",
        "Free consultation",
        "Virtual tours available",
        "Legal document check"
      ],
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
      duration: "1-2 days"
    },
    {
      id: 3,
      title: "Deal & Close",
      subtitle: "Hassle-Free Transaction",
      description: "Complete your property transaction with our assistance. Get legal support, loan assistance, and smooth documentation.",
      icon: <FaKey className="text-4xl md:text-5xl" />,
      color: "#2d3a4a",
      bgColor: "#e8eef2",
      details: [
        "Legal verification",
        "Loan assistance",
        "Registration support",
        "Post-sale service"
      ],
      image: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=600&h=400&fit=crop",
      duration: "7-15 days"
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

  // Check if section is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting)
      },
      {
        threshold: 0.3 // Trigger when 30% of section is visible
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

  const totalSlides = steps.length
  const maxIndex = totalSlides - 1

  // Auto-scroll logic (only on mobile AND when in viewport)
  useEffect(() => {
    if (isMobile && isAutoScrolling && isInViewport && totalSlides > 1) {
      autoScrollInterval.current = setInterval(() => {
        setCurrentStep((prev) => (prev === maxIndex ? 0 : prev + 1))
      }, 6000)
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
  }, [isMobile, isAutoScrolling, isInViewport, maxIndex, totalSlides])

  // Reset auto-scroll when section leaves viewport
  useEffect(() => {
    if (!isInViewport) {
      setIsAutoScrolling(true)
    }
  }, [isInViewport])

  const handleMouseEnter = () => {
    if (isMobile && isInViewport) {
      setIsAutoScrolling(false)
      if (autoScrollInterval.current) {
        clearInterval(autoScrollInterval.current)
      }
    }
  }

  const handleMouseLeave = () => {
    if (isMobile && isInViewport) {
      setIsAutoScrolling(true)
    }
  }

  const goToStep = (index) => {
    setCurrentStep(index)
    // Reset auto-scroll timer when manually navigating
    if (isMobile && isInViewport) {
      setIsAutoScrolling(false)
      setTimeout(() => {
        if (isInViewport) {
          setIsAutoScrolling(true)
        }
      }, 10000) // Resume after 10 seconds of inactivity
    }
  }

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a] mb-3">
            How It Works
          </h2>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Simple 3-step process to find or sell your dream property
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Desktop View (3 columns) */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-24 left-0 right-0 h-0.5 bg-[#e2e8f0] z-0"></div>
            <div className="absolute top-24 left-0 h-0.5 bg-[#d97706] z-0 transition-all duration-500" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}></div>
            
            {/* Steps Grid */}
            <div className="grid grid-cols-3 gap-8 relative z-10">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className="group relative"
                  onMouseEnter={() => setCurrentStep(index)}
                >
                  {/* Step Number Circle */}
                  <div className="flex justify-center mb-6">
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: currentStep >= index ? step.color : '#f7fafc',
                        color: currentStep >= index ? 'white' : step.color,
                        border: `2px solid ${step.color}`
                      }}
                    >
                      {index + 1}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <div 
                      className="p-4 rounded-2xl transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: step.bgColor, color: step.color }}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="font-heading font-bold text-xl text-[#1a2a3a] mb-2">
                      {step.title}
                    </h3>
                    <p className="font-heading font-semibold text-sm text-[#d97706] mb-3">
                      {step.subtitle}
                    </p>
                    <p className="font-body text-[#4a5568] text-sm mb-4 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Details List */}
                    <div className="space-y-2 mb-4 text-left">
                      {step.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <FaCheckCircle className="text-[#d97706] text-xs flex-shrink-0" />
                          <span className="font-body text-xs text-gray-600">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Duration Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#f7fafc] rounded-full">
                      <FaRegClock className="text-[#d97706] text-xs" />
                      <span className="font-body text-xs text-gray-600">
                        Avg. {step.duration}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Carousel View - Only auto-scrolls when in viewport */}
        <div 
          className="md:hidden relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleMouseEnter}
          onTouchEnd={handleMouseLeave}
        >
          {/* Slides */}
          <div className="overflow-hidden px-2">
            <div 
              className="transition-transform duration-500 ease-in-out flex"
              style={{ transform: `translateX(-${currentStep * 100}%)` }}
            >
              {steps.map((step) => (
                <div key={step.id} className="w-full flex-shrink-0 px-2">
                  <div className="bg-white rounded-2xl shadow-lg border border-[#e2e8f0] p-6">
                    {/* Step Number */}
                    <div className="flex justify-center mb-4">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
                        style={{ backgroundColor: step.color, color: 'white' }}
                      >
                        {step.id}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <div 
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: step.bgColor, color: step.color }}
                      >
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-heading font-bold text-xl text-[#1a2a3a] mb-2">
                        {step.title}
                      </h3>
                      <p className="font-heading font-semibold text-sm text-[#d97706] mb-3">
                        {step.subtitle}
                      </p>
                      <p className="font-body text-[#4a5568] text-sm mb-4 leading-relaxed">
                        {step.description}
                      </p>
                      
                      {/* Details List */}
                      <div className="space-y-2 mb-4 text-left">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <FaCheckCircle className="text-[#d97706] text-xs flex-shrink-0" />
                            <span className="font-body text-xs text-gray-600">
                              {detail}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Duration Badge */}
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#f7fafc] rounded-full">
                        <FaRegClock className="text-[#d97706] text-xs" />
                        <span className="font-body text-xs text-gray-600">
                          Avg. {step.duration}
                        </span>
                      </div>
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
                  onClick={() => goToStep(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentStep === index
                      ? 'w-6 h-2 bg-[#d97706]'
                      : 'w-2 h-2 bg-[#cbd5e1] hover:bg-[#d97706]'
                  }`}
                  aria-label={`Go to step ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-[#e2e8f0]">
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-3">
              <FaShieldAlt className="text-[#d97706] text-2xl" />
              <div>
                <p className="font-heading font-bold text-[#1a2a3a]">100% Secure</p>
                <p className="font-body text-xs text-gray-500">Transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-[#d97706] text-2xl" />
              <div>
                <p className="font-heading font-bold text-[#1a2a3a]">10,000+</p>
                <p className="font-body text-xs text-gray-500">Happy Customers</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FaRegBuilding className="text-[#d97706] text-2xl" />
              <div>
                <p className="font-heading font-bold text-[#1a2a3a]">500+</p>
                <p className="font-body text-xs text-gray-500">Trusted Builders</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10 md:mt-12">
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group"
          >
            <span>Get Started Now</span>
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}