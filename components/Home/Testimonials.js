'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { 
  FaStar, 
  FaStarHalfAlt, 
  FaRegStar,
  FaQuoteLeft,
  FaQuoteRight,
  FaArrowLeft,
  FaArrowRight,
  FaUserCircle,
  FaCheckCircle,
  FaRegStar as FaRegStarOutline
} from 'react-icons/fa'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [isInViewport, setIsInViewport] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const sectionRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const testimonials = [
    {
      id: 1,
      name: "Rahul Mehta",
      role: "Home Buyer",
      location: "Mumbai",
      type: "buyer",
      rating: 5,
      date: "March 2024",
      content: "Exceptional service! Found my dream 3BHK apartment in Andheri within a week. The team was very professional and helped with all legal documentation. Highly recommend Nashik Properties for anyone looking to buy property in Mumbai.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
      verified: true,
      propertyType: "Residential Apartment",
      propertyValue: "₹1.8 Cr",
      helpful: 128
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Property Seller",
      location: "Delhi NCR",
      type: "seller",
      rating: 4.8,
      date: "February 2024",
      content: "Sold my commercial property in Gurgaon within 45 days! Got multiple genuine offers and the best price. The team's marketing strategy was outstanding. Would definitely use their services again.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      verified: true,
      propertyType: "Commercial Office",
      propertyValue: "₹3.2 Cr",
      helpful: 94
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Builder Partner",
      location: "Bangalore",
      type: "builder",
      rating: 4.9,
      date: "January 2024",
      content: "As a developer, partnering with Nashik Properties was a game-changer. Their platform helped us sell 40+ units in our new project within 3 months. The lead quality is excellent and support team is responsive.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
      verified: true,
      propertyType: "Luxury Apartments",
      propertyValue: "₹25 Cr+ Sales",
      helpful: 215
    },
    {
      id: 4,
      name: "Neha Gupta",
      role: "First-Time Buyer",
      location: "Pune",
      type: "buyer",
      rating: 5,
      date: "December 2023",
      content: "Being a first-time buyer, I was nervous. The Nashik Properties team guided me through every step - from property selection to loan approval. Found a great 2BHK within my budget. Thank you team!",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
      verified: true,
      propertyType: "Affordable Housing",
      propertyValue: "₹65 Lakh",
      helpful: 167
    },
    {
      id: 5,
      name: "Suresh Reddy",
      role: "Investor",
      location: "Hyderabad",
      type: "investor",
      rating: 4.7,
      date: "November 2023",
      content: "Invested in agricultural land through Nashik Properties. The legal verification and documentation support was top-notch. The property has already appreciated by 15% in 6 months. Very satisfied.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
      verified: true,
      propertyType: "Agricultural Land",
      propertyValue: "₹1.2 Cr",
      helpful: 89
    },
    {
      id: 6,
      name: "Anjali Nair",
      role: "Commercial Tenant",
      location: "Chennai",
      type: "tenant",
      rating: 4.6,
      date: "October 2023",
      content: "Found the perfect office space for my startup. The team understood our requirements and showed us exactly what we needed. Negotiation support was excellent. Great experience overall!",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
      verified: true,
      propertyType: "Office Space",
      propertyValue: "Rented",
      helpful: 73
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

  const itemsPerView = isMobile ? 1 : 2
  const totalSlides = Math.ceil(testimonials.length / itemsPerView)
  const maxIndex = totalSlides - 1

  // Auto-scroll logic
  useEffect(() => {
    if (isInViewport && isAutoScrolling && totalSlides > 1) {
      autoScrollInterval.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const renderRatingStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`star-${i}`} className="text-[#d97706] text-sm" />)
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half-star" className="text-[#d97706] text-sm" />)
    }
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-[#d97706] text-sm" />)
    }
    return stars
  }

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#1a2a3a] to-[#2d3a4a] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            What Our Customers Say
          </h2>
          <p className="font-body text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            Real stories from happy buyers, sellers, and partners
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Desktop/Tablet Carousel View (2 columns) */}
        <div className="hidden md:block">
          <div 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Navigation Arrows */}
            {totalSlides > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 bg-[#d97706] hover:bg-[#b65d00] text-white rounded-full p-2 transition-all duration-200 shadow-lg"
                  aria-label="Previous"
                >
                  <FaArrowLeft className="w-5 h-5" />
                </button>
                
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 bg-[#d97706] hover:bg-[#b65d00] text-white rounded-full p-2 transition-all duration-200 shadow-lg"
                  aria-label="Next"
                >
                  <FaArrowRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="overflow-hidden px-8">
              <div 
                className="transition-transform duration-500 ease-in-out flex"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-2 gap-6">
                      {testimonials.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((testimonial) => (
                        <div
                          key={testimonial.id}
                          className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1"
                        >
                          {/* Quote Icon */}
                          <div className="relative pt-6 px-6">
                            <FaQuoteLeft className="text-[#d97706]/20 text-4xl absolute top-4 left-4" />
                            <FaQuoteRight className="text-[#d97706]/20 text-4xl absolute bottom-4 right-4" />
                            
                            {/* Content */}
                            <div className="relative z-10">
                              <p className="font-body text-gray-700 text-sm leading-relaxed mb-6 min-h-[100px]">
                                "{testimonial.content}"
                              </p>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-1 mb-4">
                              {renderRatingStars(testimonial.rating)}
                              <span className="font-body text-xs text-gray-500 ml-2">
                                {testimonial.rating}
                              </span>
                            </div>

                            {/* User Info */}
                            <div className="flex items-center gap-4 pt-4 border-t border-[#e2e8f0]">
                              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                                <div 
                                  className="w-full h-full bg-cover bg-center"
                                  style={{ backgroundImage: `url(${testimonial.image})` }}
                                ></div>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2">
                                  <h4 className="font-heading font-bold text-[#1a2a3a]">
                                    {testimonial.name}
                                  </h4>
                                  {testimonial.verified && (
                                    <FaCheckCircle className="text-green-500 text-xs" />
                                  )}
                                </div>
                                <p className="font-body text-xs text-gray-500">
                                  {testimonial.role} • {testimonial.location}
                                </p>
                                <div className="flex items-center gap-3 mt-1">
                                  <span className="font-body text-xs text-[#d97706] font-semibold">
                                    {testimonial.propertyType}
                                  </span>
                                  <span className="font-body text-xs text-gray-400">
                                    {testimonial.propertyValue}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Helpful Count */}
                            <div className="mt-4 pt-3 border-t border-[#e2e8f0]">
                              <p className="font-body text-xs text-gray-400">
                                ❤️ {testimonial.helpful} people found this helpful • {testimonial.date}
                              </p>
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
                        : 'w-2 h-2 bg-white/30 hover:bg-white/50'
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
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-2">
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-6">
                      {/* Quote Icons */}
                      <div className="flex justify-between mb-4">
                        <FaQuoteLeft className="text-[#d97706]/20 text-3xl" />
                        <FaQuoteRight className="text-[#d97706]/20 text-3xl" />
                      </div>

                      {/* Content */}
                      <p className="font-body text-gray-700 text-sm leading-relaxed mb-4">
                        "{testimonial.content}"
                      </p>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-4">
                        {renderRatingStars(testimonial.rating)}
                        <span className="font-body text-xs text-gray-500 ml-2">
                          ({testimonial.rating})
                        </span>
                      </div>

                      {/* User Info */}
                      <div className="flex items-center gap-3 pt-4 border-t border-[#e2e8f0]">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                          <div 
                            className="w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${testimonial.image})` }}
                          ></div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-heading font-bold text-[#1a2a3a] text-base">
                              {testimonial.name}
                            </h4>
                            {testimonial.verified && (
                              <FaCheckCircle className="text-green-500 text-xs" />
                            )}
                          </div>
                          <p className="font-body text-xs text-gray-500">
                            {testimonial.role} • {testimonial.location}
                          </p>
                          <p className="font-body text-xs text-[#d97706] font-semibold mt-1">
                            {testimonial.propertyType}
                          </p>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-4 pt-3 border-t border-[#e2e8f0] flex justify-between">
                        <p className="font-body text-xs text-gray-400">
                          ❤️ {testimonial.helpful} helpful
                        </p>
                        <p className="font-body text-xs text-gray-400">
                          {testimonial.date}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          {testimonials.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentIndex === index
                      ? 'w-6 h-2 bg-[#d97706]'
                      : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Stats Summary */}
        <div className="mt-12 md:mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-white">5000+</p>
              <p className="font-body text-sm text-gray-300">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-white">4.8</p>
              <p className="font-body text-sm text-gray-300">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-white">1200+</p>
              <p className="font-body text-sm text-gray-300">Verified Reviews</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-bold text-white">98%</p>
              <p className="font-body text-sm text-gray-300">Satisfaction Rate</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10 md:mt-12">
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group"
          >
            <span>Read More Stories</span>
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}