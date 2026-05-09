'use client'

import { useState, useEffect, useRef } from 'react'
import { 
  FaHome, 
  FaUsers, 
  FaBuilding, 
  FaCity,
  FaTrophy,
  FaClock,
  FaHandshake,
  FaChartLine
} from 'react-icons/fa'

export default function StatsCounter() {
  const [isInViewport, setIsInViewport] = useState(false)
  const [counters, setCounters] = useState({
    properties: 0,
    customers: 0,
    builders: 0,
    cities: 0,
    years: 0,
    deals: 0,
    satisfaction: 0,
    growth: 0
  })
  
  const sectionRef = useRef(null)
  const animationStarted = useRef(false)

  const stats = [
    {
      id: 1,
      label: "Properties Listed",
      value: 12500,
      suffix: "+",
      icon: <FaHome className="text-3xl md:text-4xl" />,
      color: "#d97706",
      bgColor: "#fef3e8",
      duration: 2000
    },
    {
      id: 2,
      label: "Happy Customers",
      value: 15000,
      suffix: "+",
      icon: <FaUsers className="text-3xl md:text-4xl" />,
      color: "#1a2a3a",
      bgColor: "#e8edf2",
      duration: 2000
    },
    {
      id: 3,
      label: "Trusted Builders",
      value: 500,
      suffix: "+",
      icon: <FaBuilding className="text-3xl md:text-4xl" />,
      color: "#2d3a4a",
      bgColor: "#e8eef2",
      duration: 1500
    },
    {
      id: 4,
      label: "Cities Covered",
      value: 50,
      suffix: "+",
      icon: <FaCity className="text-3xl md:text-4xl" />,
      color: "#d97706",
      bgColor: "#fef3e8",
      duration: 1500
    },
    {
      id: 5,
      label: "Years of Excellence",
      value: 15,
      suffix: "",
      icon: <FaTrophy className="text-3xl md:text-4xl" />,
      color: "#1a2a3a",
      bgColor: "#e8edf2",
      duration: 1000
    },
    {
      id: 6,
      label: "Successful Deals",
      value: 25000,
      suffix: "+",
      icon: <FaHandshake className="text-3xl md:text-4xl" />,
      color: "#2d3a4a",
      bgColor: "#e8eef2",
      duration: 2000
    },
    {
      id: 7,
      label: "Customer Satisfaction",
      value: 98,
      suffix: "%",
      icon: <FaChartLine className="text-3xl md:text-4xl" />,
      color: "#d97706",
      bgColor: "#fef3e8",
      duration: 1500
    },
    {
      id: 8,
      label: "Avg. Response Time",
      value: 30,
      suffix: "min",
      icon: <FaClock className="text-3xl md:text-4xl" />,
      color: "#1a2a3a",
      bgColor: "#e8edf2",
      duration: 1000
    }
  ]

  // Check if section is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animationStarted.current) {
          setIsInViewport(true)
          animationStarted.current = true
        }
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

  // Animate counters when in viewport
  useEffect(() => {
    if (isInViewport) {
      stats.forEach((stat) => {
        const startValue = 0
        const endValue = stat.value
        const duration = stat.duration
        const increment = endValue / (duration / 16) // 60fps
        let current = startValue
        let startTime = null

        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp
          const progress = timestamp - startTime
          const percentage = Math.min(progress / duration, 1)
          current = Math.floor(endValue * percentage)
          
          setCounters(prev => ({
            ...prev,
            [stat.label.toLowerCase().replace(/\s+/g, '_')]: current
          }))

          if (progress < duration) {
            requestAnimationFrame(animate)
          } else {
            setCounters(prev => ({
              ...prev,
              [stat.label.toLowerCase().replace(/\s+/g, '_')]: endValue
            }))
          }
        }

        requestAnimationFrame(animate)
      })
    }
  }, [isInViewport])

  const getCounterValue = (label) => {
    const key = label.toLowerCase().replace(/\s+/g, '_')
    return counters[key] || 0
  }

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#1a2a3a] to-[#2d3a4a] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            Our Impact in Numbers
          </h2>
          <p className="font-body text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            Trusted by thousands of customers across India
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: stat.bgColor, color: stat.color }}
                >
                  {stat.icon}
                </div>
              </div>

              {/* Counter */}
              <div className="mb-2">
                <span className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                  {getCounterValue(stat.label)}
                </span>
                <span className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-[#d97706]">
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <p className="font-body text-sm md:text-base text-gray-300">
                {stat.label}
              </p>

              {/* Progress Bar Animation */}
              <div className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#d97706] rounded-full transition-all duration-1000 ease-out"
                  style={{ 
                    width: isInViewport 
                      ? `${(getCounterValue(stat.label) / stat.value) * 100}%` 
                      : '0%' 
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Banner */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-[#d97706] to-[#b65d00] rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <div>
              <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-1">
                India's Fastest Growing Real Estate Platform
              </h3>
              <p className="font-body text-white/90 text-sm md:text-base">
                Join 50,000+ monthly active users finding their dream properties
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
              <FaChartLine className="text-white text-xl" />
              <span className="font-heading text-2xl font-bold text-white">200%</span>
              <span className="font-body text-sm text-white">Growth in 2024</span>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-10 md:mt-12 flex flex-wrap justify-center gap-6 md:gap-10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#d97706] rounded-full"></div>
            <span className="font-body text-xs text-gray-300">RERA Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#d97706] rounded-full"></div>
            <span className="font-body text-xs text-gray-300">ISO Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#d97706] rounded-full"></div>
            <span className="font-body text-xs text-gray-300">GDPR Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#d97706] rounded-full"></div>
            <span className="font-body text-xs text-gray-300">PCI DSS Secure</span>
          </div>
        </div>
      </div>
    </section>
  )
}