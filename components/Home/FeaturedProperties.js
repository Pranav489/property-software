'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { 
  FaMapMarkerAlt, 
  FaBed, 
  FaBath, 
  FaRulerCombined,
  FaHeart,
  FaRegHeart,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'

export default function FeaturedProperties() {
  const [likedProperties, setLikedProperties] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const [itemsPerView, setItemsPerView] = useState(3)
  const scrollContainerRef = useRef(null)
  const autoScrollInterval = useRef(null)

  const properties = [
    {
      id: 1,
      title: "Luxury 4BHK Villa with Pool",
      type: "buy",
      category: "residential",
      price: "₹3.5 Cr",
      emi: "₹25,000/month",
      location: "Andheri West, Mumbai",
      bedrooms: 4,
      bathrooms: 5,
      area: "3200 sq.ft",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      rating: 4.5,
      reviews: 128,
      featured: true,
      badge: "Luxury",
      badgeColor: "#d97706"
    },
    {
      id: 2,
      title: "Modern Commercial Office Space",
      type: "commercial",
      category: "commercial",
      price: "₹1.8 Cr",
      emi: "₹15,000/month",
      location: "Bandra Kurla Complex, Mumbai",
      bedrooms: 0,
      bathrooms: 2,
      area: "1500 sq.ft",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c",
      rating: 4.8,
      reviews: 94,
      featured: true,
      badge: "Hot Deal",
      badgeColor: "#e53e3e"
    },
    {
      id: 3,
      title: "Spacious 3BHK Apartment",
      type: "rent",
      category: "residential",
      price: "₹65,000/month",
      emi: null,
      location: "Powai, Mumbai",
      bedrooms: 3,
      bathrooms: 3,
      area: "1800 sq.ft",
      image: "https://images.unsplash.com/photo-1560185007-cde436f6a4d0",
      rating: 4.3,
      reviews: 67,
      featured: false,
      badge: "For Rent",
      badgeColor: "#38a169"
    },
    {
      id: 4,
      title: "Commercial Retail Space",
      type: "commercial",
      category: "commercial",
      price: "₹2.2 Cr",
      emi: "₹18,000/month",
      location: "Andheri East, Mumbai",
      bedrooms: 0,
      bathrooms: 1,
      area: "800 sq.ft",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04",
      rating: 4.6,
      reviews: 45,
      featured: true,
      badge: "Prime Location",
      badgeColor: "#d97706"
    },
    {
      id: 5,
      title: "Agricultural Land for Investment",
      type: "buy",
      category: "land",
      price: "₹1.2 Cr",
      emi: "₹10,000/month",
      location: "Lonavala, Pune",
      bedrooms: 0,
      bathrooms: 0,
      area: "2.5 acres",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      rating: 4.4,
      reviews: 32,
      featured: false,
      badge: "Investment",
      badgeColor: "#2d3a4a"
    },
    {
      id: 6,
      title: "Luxury Penthouse with Sea View",
      type: "buy",
      category: "residential",
      price: "₹8.5 Cr",
      emi: "₹65,000/month",
      location: "Juhu, Mumbai",
      bedrooms: 5,
      bathrooms: 6,
      area: "4500 sq.ft",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
      rating: 5.0,
      reviews: 210,
      featured: true,
      badge: "Premium",
      badgeColor: "#d97706"
    },
    {
      id: 7,
      title: "Modern Studio Apartment",
      type: "rent",
      category: "residential",
      price: "₹35,000/month",
      emi: null,
      location: "Lower Parel, Mumbai",
      bedrooms: 1,
      bathrooms: 1,
      area: "650 sq.ft",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
      rating: 4.2,
      reviews: 56,
      featured: false,
      badge: "Trending",
      badgeColor: "#d97706"
    },
    {
      id: 8,
      title: "Industrial Warehouse Space",
      type: "commercial",
      category: "commercial",
      price: "₹4.5 Cr",
      emi: "₹35,000/month",
      location: "Navi Mumbai",
      bedrooms: 0,
      bathrooms: 2,
      area: "5000 sq.ft",
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa",
      rating: 4.7,
      reviews: 28,
      featured: true,
      badge: "Warehouse",
      badgeColor: "#2d3a4a"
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

  const totalSlides = Math.ceil(properties.length / itemsPerView)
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

  const toggleLike = (id) => {
    setLikedProperties(prev => 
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
      stars.push(<FaStarHalfAlt key="half-star" className="text-[#d97706] text-sm" />)
    }
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-[#d97706] text-sm" />)
    }
    return stars
  }

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a] mb-3">
            Featured Properties
          </h2>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Handpicked premium properties just for you
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Carousel Container */}
        <div 
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative"
        >
          {/* Navigation Arrows */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-[#d97706] hover:text-white transition-all duration-200 hidden md:block"
                aria-label="Previous"
              >
                <FaChevronLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 z-20 bg-white shadow-lg rounded-full p-2 hover:bg-[#d97706] hover:text-white transition-all duration-200 hidden md:block"
                aria-label="Next"
              >
                <FaChevronRight className="w-5 h-5" />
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
                    {properties.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((property) => (
                      <div
                        key={property.id}
                        className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-[#e2e8f0] hover:-translate-y-1"
                      >
                        {/* Image Container */}
                        <div className="relative h-56 md:h-64 overflow-hidden">
                          <div 
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            style={{ backgroundImage: `url(${property.image})` }}
                          >
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                          </div>

                          {/* Badge */}
                          <div 
                            className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg"
                            style={{ backgroundColor: property.badgeColor }}
                          >
                            {property.badge}
                          </div>

                          {/* Like Button */}
                          <button
                            onClick={() => toggleLike(property.id)}
                            className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                          >
                            {likedProperties.includes(property.id) ? (
                              <FaHeart className="text-red-500 text-lg" />
                            ) : (
                              <FaRegHeart className="text-gray-600 text-lg hover:text-red-500" />
                            )}
                          </button>

                          {/* Price Tag */}
                          <div className="absolute bottom-3 left-3 z-10 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg">
                            <p className="font-heading font-bold text-[#1a2a3a] text-lg">
                              {property.price}
                            </p>
                            {property.emi && (
                              <p className="font-body text-xs text-gray-600">EMI: {property.emi}</p>
                            )}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-4 md:p-5">
                          {/* Title */}
                          <h3 className="font-heading font-bold text-lg md:text-xl text-[#1a2a3a] mb-2 line-clamp-1">
                            {property.title}
                          </h3>

                          {/* Location */}
                          <div className="flex items-center gap-1 text-gray-500 mb-3">
                            <FaMapMarkerAlt className="text-[#d97706] text-sm" />
                            <p className="font-body text-sm">{property.location}</p>
                          </div>

                          {/* Features */}
                          <div className="flex items-center justify-between border-t border-b border-[#e2e8f0] py-3 mb-3">
                            {property.bedrooms > 0 && (
                              <div className="flex items-center gap-2">
                                <FaBed className="text-[#d97706] text-base" />
                                <span className="font-body text-sm text-gray-600">
                                  {property.bedrooms} Beds
                                </span>
                              </div>
                            )}
                            {property.bathrooms > 0 && (
                              <div className="flex items-center gap-2">
                                <FaBath className="text-[#d97706] text-base" />
                                <span className="font-body text-sm text-gray-600">
                                  {property.bathrooms} Baths
                                </span>
                              </div>
                            )}
                            <div className="flex items-center gap-2">
                              <FaRulerCombined className="text-[#d97706] text-base" />
                              <span className="font-body text-sm text-gray-600">
                                {property.area}
                              </span>
                            </div>
                          </div>

                          {/* Rating and View Button */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-0.5">
                                {renderRatingStars(property.rating)}
                              </div>
                              <span className="font-body text-sm text-gray-500">
                                ({property.reviews})
                              </span>
                            </div>
                            
                            <Link
                              href={`/property/${property.id}`}
                              className="inline-flex items-center gap-1 text-[#d97706] font-button font-semibold text-sm hover:gap-2 transition-all"
                            >
                              View Details
                              <span className="text-lg">→</span>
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

          {/* Dots Indicator */}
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

        {/* View All Button */}
        <div className="text-center mt-10 md:mt-12">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group"
          >
            <span>View All Properties</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}