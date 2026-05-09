'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaBuilding, 
  FaStar, 
  FaRegStar,
  FaArrowRight,
  FaCheckCircle,
  FaUsers,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaRulerCombined,
  FaHeart,
  FaRegHeart,
  FaShieldAlt
} from 'react-icons/fa'

export default function BuilderSpotlight() {
  const [hoveredBuilder, setHoveredBuilder] = useState(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [isInViewport, setIsInViewport] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [likedBuilders, setLikedBuilders] = useState([])
  const sectionRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const builders = [
    {
      id: 1,
      name: "Godrej Properties",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
      established: 1990,
      projects: 45,
      ongoingProjects: 12,
      rating: 4.8,
      reviews: 1250,
      verified: true,
      description: "Leading real estate developer known for luxury residential and commercial projects across India.",
      featuredProjects: [
        {
          name: "Godrej Riviera",
          location: "Pune",
          price: "₹1.2 Cr onwards",
          type: "Luxury Apartments",
          area: "1200-2500 sq.ft"
        },
        {
          name: "Godrej Woods",
          location: "Noida",
          price: "₹85 Lakh onwards",
          type: "Premium Homes",
          area: "950-1800 sq.ft"
        }
      ],
      image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=400&fit=crop",
      color: "#d97706",
      badge: "Top Rated",
      badgeColor: "#d97706"
    },
    {
      id: 2,
      name: "Lodha Group",
      logo: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=200&h=200&fit=crop",
      established: 1980,
      projects: 60,
      ongoingProjects: 15,
      rating: 4.7,
      reviews: 980,
      verified: true,
      description: "Iconic developer creating landmark residential communities and world-class amenities.",
      featuredProjects: [
        {
          name: "Lodha World Towers",
          location: "Mumbai",
          price: "₹3.5 Cr onwards",
          type: "Ultra Luxury",
          area: "1800-4500 sq.ft"
        },
        {
          name: "Lodha Azur",
          location: "Thane",
          price: "₹95 Lakh onwards",
          type: "Premium Apartments",
          area: "1100-2200 sq.ft"
        }
      ],
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop",
      color: "#1a2a3a",
      badge: "Most Trusted",
      badgeColor: "#1a2a3a"
    },
    {
      id: 3,
      name: "Prestige Group",
      logo: "https://images.unsplash.com/photo-1582653291997-079a1b04c2e2?w=200&h=200&fit=crop",
      established: 1986,
      projects: 52,
      ongoingProjects: 18,
      rating: 4.9,
      reviews: 2100,
      verified: true,
      description: "South India's premier developer known for innovative designs and timely delivery.",
      featuredProjects: [
        {
          name: "Prestige City",
          location: "Bangalore",
          price: "₹1.5 Cr onwards",
          type: "Integrated Township",
          area: "1400-3200 sq.ft"
        },
        {
          name: "Prestige High Fields",
          location: "Hyderabad",
          price: "₹1.1 Cr onwards",
          type: "Luxury Villas",
          area: "2000-4000 sq.ft"
        }
      ],
      image: "https://images.unsplash.com/photo-1582653291997-079a1b04c2e2?w=600&h=400&fit=crop",
      color: "#2d3a4a",
      badge: "Highest Rated",
      badgeColor: "#d97706"
    },
    {
      id: 4,
      name: "DLF Limited",
      logo: "https://images.unsplash.com/photo-1577412647305-991150c7d163?w=200&h=200&fit=crop",
      established: 1946,
      projects: 78,
      ongoingProjects: 22,
      rating: 4.6,
      reviews: 1850,
      verified: true,
      description: "India's largest real estate developer with iconic commercial and residential properties.",
      featuredProjects: [
        {
          name: "DLF Downtown",
          location: "Gurgaon",
          price: "₹2.8 Cr onwards",
          type: "Luxury Residences",
          area: "1600-3500 sq.ft"
        },
        {
          name: "DLF Gardencity",
          location: "Noida",
          price: "₹1.8 Cr onwards",
          type: "Premium Homes",
          area: "1300-2800 sq.ft"
        }
      ],
      image: "https://images.unsplash.com/photo-1577412647305-991150c7d163?w=600&h=400&fit=crop",
      color: "#d97706",
      badge: "Industry Leader",
      badgeColor: "#1a2a3a"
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
  const totalSlides = Math.ceil(builders.length / itemsPerView)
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

  const toggleLike = (id) => {
    setLikedBuilders(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    )
  }

  const renderRatingStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`star-${i}`} className="text-[#d97706] text-sm" />)
    }
    if (hasHalfStar) {
      stars.push(<FaStar key="half-star" className="text-[#d97706] text-sm opacity-50" />)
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
      className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a] mb-3">
            Builder & Developer Spotlight
          </h2>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Partnering with India's most trusted and verified real estate developers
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
            <div className="overflow-hidden">
              <div 
                className="transition-transform duration-500 ease-in-out flex"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-2 gap-6 px-4">
                      {builders.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((builder) => (
                        <div
                          key={builder.id}
                          onMouseEnter={() => setHoveredBuilder(builder.id)}
                          onMouseLeave={() => setHoveredBuilder(null)}
                          className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#e2e8f0] hover:-translate-y-2"
                        >
                          {/* Header with Logo */}
                          <div className="relative bg-gradient-to-r from-[#1a2a3a] to-[#2d3a4a] p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center overflow-hidden">
                                  <div 
                                    className="w-full h-full bg-cover bg-center"
                                    style={{ backgroundImage: `url(${builder.logo})` }}
                                  ></div>
                                </div>
                                <div>
                                  <h3 className="font-heading font-bold text-xl text-white">
                                    {builder.name}
                                  </h3>
                                  <div className="flex items-center gap-2 mt-1">
                                    <FaCalendarAlt className="text-[#d97706] text-xs" />
                                    <span className="font-body text-xs text-gray-300">
                                      Est. {builder.established}
                                    </span>
                                    {builder.verified && (
                                      <div className="flex items-center gap-1 bg-green-500/20 px-2 py-0.5 rounded-full">
                                        <FaCheckCircle className="text-green-400 text-xs" />
                                        <span className="font-body text-xs text-green-400">Verified</span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <button
                                onClick={() => toggleLike(builder.id)}
                                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
                              >
                                {likedBuilders.includes(builder.id) ? (
                                  <FaHeart className="text-red-500" />
                                ) : (
                                  <FaRegHeart className="text-white" />
                                )}
                              </button>
                            </div>
                            <div className="absolute top-4 right-20">
                              <div 
                                className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                                style={{ backgroundColor: builder.badgeColor }}
                              >
                                {builder.badge}
                              </div>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            {/* Description */}
                            <p className="font-body text-sm text-gray-600 mb-4 leading-relaxed">
                              {builder.description}
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-3 mb-4">
                              <div className="text-center p-2 bg-[#f7fafc] rounded-lg">
                                <FaBuilding className="text-[#d97706] text-lg mx-auto mb-1" />
                                <p className="font-heading font-bold text-[#1a2a3a]">{builder.projects}+</p>
                                <p className="font-body text-xs text-gray-500">Total Projects</p>
                              </div>
                              <div className="text-center p-2 bg-[#f7fafc] rounded-lg">
                                <FaUsers className="text-[#d97706] text-lg mx-auto mb-1" />
                                <p className="font-heading font-bold text-[#1a2a3a]}">{builder.ongoingProjects}</p>
                                <p className="font-body text-xs text-gray-500">Ongoing</p>
                              </div>
                              <div className="text-center p-2 bg-[#f7fafc] rounded-lg">
                                <div className="flex justify-center mb-1">
                                  {renderRatingStars(builder.rating)}
                                </div>
                                <p className="font-body text-xs text-gray-500">{builder.reviews} reviews</p>
                              </div>
                            </div>

                            {/* Featured Projects */}
                            <div className="mb-4">
                              <h4 className="font-heading font-semibold text-sm text-[#1a2a3a] mb-2">
                                Featured Projects
                              </h4>
                              <div className="space-y-2">
                                {builder.featuredProjects.map((project, idx) => (
                                  <div key={idx} className="bg-[#f7fafc] rounded-lg p-3">
                                    <div className="flex justify-between items-start mb-1">
                                      <p className="font-heading font-semibold text-sm text-[#1a2a3a]">
                                        {project.name}
                                      </p>
                                      <span className="font-body text-xs text-[#d97706] font-semibold">
                                        {project.price}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-1">
                                      <div className="flex items-center gap-1">
                                        <FaMapMarkerAlt size={10} />
                                        <span>{project.location}</span>
                                      </div>
                                      <div className="flex items-center gap-1">
                                        <FaRulerCombined size={10} />
                                        <span>{project.area}</span>
                                      </div>
                                    </div>
                                    <p className="font-body text-xs text-gray-500">
                                      {project.type}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* CTA Button */}
                            <Link
                              href={`/builders/${builder.name.toLowerCase().replace(/\s+/g, '-')}`}
                              className="inline-flex items-center justify-between w-full gap-2 bg-[#d97706] text-white font-button font-semibold px-4 py-2.5 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group"
                            >
                              <span>View Projects</span>
                              <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                            </Link>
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
              {builders.map((builder) => (
                <div key={builder.id} className="w-full flex-shrink-0 px-2">
                  <div className="bg-white rounded-2xl shadow-lg border border-[#e2e8f0] overflow-hidden">
                    {/* Header */}
                    <div className="relative bg-gradient-to-r from-[#1a2a3a] to-[#2d3a4a] p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center overflow-hidden">
                            <div 
                              className="w-full h-full bg-cover bg-center"
                              style={{ backgroundImage: `url(${builder.logo})` }}
                            ></div>
                          </div>
                          <div>
                            <h3 className="font-heading font-bold text-lg text-white">
                              {builder.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <FaCalendarAlt className="text-[#d97706] text-xs" />
                              <span className="font-body text-xs text-gray-300">
                                Est. {builder.established}
                              </span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleLike(builder.id)}
                          className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
                        >
                          {likedBuilders.includes(builder.id) ? (
                            <FaHeart className="text-red-500" />
                          ) : (
                            <FaRegHeart className="text-white" />
                          )}
                        </button>
                      </div>
                      <div className="absolute top-3 right-12">
                        <div 
                          className="px-2 py-0.5 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: builder.badgeColor }}
                        >
                          {builder.badge}
                        </div>
                      </div>
                      {builder.verified && (
                        <div className="mt-2 flex items-center gap-1">
                          <FaCheckCircle className="text-green-400 text-xs" />
                          <span className="font-body text-xs text-green-400">Verified Builder</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <p className="font-body text-sm text-gray-600 mb-4">
                        {builder.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="text-center p-2 bg-[#f7fafc] rounded-lg">
                          <p className="font-heading font-bold text-[#1a2a3a] text-sm">{builder.projects}+</p>
                          <p className="font-body text-xs text-gray-500">Projects</p>
                        </div>
                        <div className="text-center p-2 bg-[#f7fafc] rounded-lg">
                          <p className="font-heading font-bold text-[#1a2a3a] text-sm">{builder.ongoingProjects}</p>
                          <p className="font-body text-xs text-gray-500">Ongoing</p>
                        </div>
                        <div className="text-center p-2 bg-[#f7fafc] rounded-lg">
                          <div className="flex justify-center gap-0.5 mb-1">
                            {renderRatingStars(builder.rating)}
                          </div>
                          <p className="font-body text-xs text-gray-500">{builder.reviews}</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-heading font-semibold text-sm text-[#1a2a3a] mb-2">
                          Featured Projects
                        </h4>
                        <div className="space-y-2">
                          {builder.featuredProjects.slice(0, 2).map((project, idx) => (
                            <div key={idx} className="bg-[#f7fafc] rounded-lg p-2">
                              <p className="font-heading font-semibold text-sm text-[#1a2a3a]">
                                {project.name}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <FaMapMarkerAlt size={10} />
                                <span>{project.location}</span>
                                <span>•</span>
                                <span>{project.price}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={`/builders/${builder.name.toLowerCase().replace(/\s+/g, '-')}`}
                        className="inline-flex items-center justify-center w-full gap-2 bg-[#d97706] text-white font-button font-semibold px-4 py-2.5 rounded-lg hover:bg-[#b65d00] transition-all"
                      >
                        View Projects
                        <FaArrowRight className="text-sm" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          {builders.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {builders.map((_, index) => (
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

        {/* Partner CTA */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-[#1a2a3a] to-[#2d3a4a] rounded-2xl p-6 md:p-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-left">
              <h4 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
                Are you a Builder or Developer?
              </h4>
              <p className="font-body text-gray-300 text-sm md:text-base">
                Partner with India's fastest-growing real estate platform
              </p>
            </div>
            <Link
              href="/become-partner"
              className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-6 py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group whitespace-nowrap"
            >
              <span>Become a Partner</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}