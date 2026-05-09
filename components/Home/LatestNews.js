'use client'

import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import {
    FaNewspaper,
    FaCalendarAlt,
    FaUser,
    FaClock,
    FaArrowRight,
    FaTag,
    FaShareAlt,
    FaBookmark,
    FaRegBookmark,
    FaEye
} from 'react-icons/fa'

export default function LatestNews() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isAutoScrolling, setIsAutoScrolling] = useState(true)
    const [isInViewport, setIsInViewport] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [bookmarkedPosts, setBookmarkedPosts] = useState([])
    const sectionRef = useRef(null)
    const autoScrollInterval = useRef(null)

    const blogPosts = [
        {
            id: 1,
            title: "2024 Real Estate Market Trends: What Buyers Need to Know",
            excerpt: "Discover the latest trends shaping the Indian real estate market in 2024, from price fluctuations to emerging hotspots.",
            category: "Market Trends",
            author: "Rahul Sharma",
            authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
            date: "March 15, 2024",
            readTime: "5 min read",
            views: 12500,
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffc?w=600&h=400&fit=crop",
            tags: ["Market Analysis", "Investment Tips"],
            featured: true,
            color: "#d97706"
        },
        {
            id: 2,
            title: "RERA Updates: New Guidelines for Home Buyers in 2024",
            excerpt: "Stay informed about the latest RERA regulations that protect home buyers and ensure transparent property transactions.",
            category: "Legal Updates",
            author: "Priya Mehta",
            authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
            date: "March 12, 2024",
            readTime: "4 min read",
            views: 8900,
            image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop",
            tags: ["RERA", "Legal"],
            featured: true,
            color: "#1a2a3a"
        },
        {
            id: 3,
            title: "Top 10 Cities for Real Estate Investment in 2024",
            excerpt: "Explore the most promising cities for real estate investment this year, with high ROI potential and developing infrastructure.",
            category: "Investment Guide",
            author: "Amit Kumar",
            authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
            date: "March 10, 2024",
            readTime: "7 min read",
            views: 15600,
            image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
            tags: ["Investment", "Top Cities"],
            featured: false,
            color: "#2d3a4a"
        },
        {
            id: 4,
            title: "Home Loan Guide: Interest Rates & Tax Benefits 2024",
            excerpt: "Complete guide to home loans including current interest rates, tax benefits, and tips for first-time home buyers.",
            category: "Finance",
            author: "Neha Gupta",
            authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
            date: "March 8, 2024",
            readTime: "6 min read",
            views: 11200,
            image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
            tags: ["Home Loan", "Finance"],
            featured: false,
            color: "#d97706"
        },
        {
            id: 5,
            title: "Sustainable Living: Eco-Friendly Homes on the Rise",
            excerpt: "Learn about the growing trend of sustainable and eco-friendly homes, and why they're becoming popular among buyers.",
            category: "Lifestyle",
            author: "Vikram Singh",
            authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
            date: "March 5, 2024",
            readTime: "4 min read",
            views: 7400,
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop",
            tags: ["Eco-Friendly", "Sustainability"],
            featured: false,
            color: "#1a2a3a"
        },
        {
            id: 6,
            title: "Commercial Real Estate Outlook: Post-Pandemic Recovery",
            excerpt: "Analysis of commercial real estate recovery trends, office space demand, and future projections for 2024-2025.",
            category: "Commercial",
            author: "Sanjay Patel",
            authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
            date: "March 3, 2024",
            readTime: "5 min read",
            views: 9800,
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
            tags: ["Commercial", "Recovery"],
            featured: true,
            color: "#2d3a4a"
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
    const totalSlides = Math.ceil(blogPosts.length / itemsPerView)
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

    const toggleBookmark = (id) => {
        setBookmarkedPosts(prev =>
            prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
        )
    }

    const formatNumber = (num) => {
        if (num >= 10000) {
            return (num / 1000).toFixed(1) + 'k'
        }
        return num.toString()
    }

    return (
        <section
            ref={sectionRef}
            className="py-12 md:py-16 lg:py-20 bg-white overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="text-center mb-10 md:mb-12">
                    <div className="flex justify-center items-center gap-2 mb-3">
                        <FaNewspaper className="text-[#d97706] text-2xl" />
                        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a]">
                            Latest Real Estate News
                        </h2>
                    </div>
                    <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
                        Stay updated with market trends, investment tips, and industry insights
                    </p>
                    <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10">
                    {['All', 'Market Trends', 'Legal Updates', 'Investment Guide', 'Finance', 'Lifestyle', 'Commercial'].map((category) => (
                        <button
                            key={category}
                            className="px-3 md:px-4 py-1.5 md:py-2 bg-[#f7fafc] rounded-full text-xs md:text-sm font-body text-[#4a5568] hover:bg-[#d97706] hover:text-white transition-all duration-200"
                        >
                            {category}
                        </button>
                    ))}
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
                                            {blogPosts.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((post) => (
                                                <div
                                                    key={post.id}
                                                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-[#e2e8f0] hover:-translate-y-2"
                                                >
                                                    {/* Image */}
                                                    <div className="relative h-48 overflow-hidden">
                                                        <div
                                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                                            style={{ backgroundImage: `url(${post.image})` }}
                                                        >
                                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                                                        </div>

                                                        {/* Category Badge */}
                                                        <div
                                                            className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-lg"
                                                            style={{ backgroundColor: post.color }}
                                                        >
                                                            {post.category}
                                                        </div>

                                                        {/* Featured Badge */}
                                                        {post.featured && (
                                                            <div className="absolute top-3 right-3 z-10 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                                                                Featured
                                                            </div>
                                                        )}

                                                        {/* Bookmark Button */}
                                                        <button
                                                            onClick={() => toggleBookmark(post.id)}
                                                            className="absolute bottom-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                                        >
                                                            {bookmarkedPosts.includes(post.id) ? (
                                                                <FaBookmark className="text-[#d97706]" />
                                                            ) : (
                                                                <FaRegBookmark className="text-gray-600" />
                                                            )}
                                                        </button>
                                                    </div>

                                                    {/* Content */}
                                                    <div className="p-5">
                                                        <h3 className="font-heading font-bold text-lg text-[#1a2a3a] mb-2 line-clamp-2 min-h-[56px]">
                                                            {post.title}
                                                        </h3>
                                                        <p className="font-body text-sm text-gray-600 mb-4 line-clamp-2 min-h-[40px]">
                                                            {post.excerpt}
                                                        </p>

                                                        {/* Meta Info */}
                                                        <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
                                                            <div className="flex items-center gap-1">
                                                                <FaCalendarAlt size={10} />
                                                                <span>{post.date}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <FaClock size={10} />
                                                                <span>{post.readTime}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <FaEye size={10} />
                                                                <span>{formatNumber(post.views)} views</span>
                                                            </div>
                                                        </div>

                                                        {/* Author */}
                                                        <div className="flex items-center gap-2 mb-3 pt-2 border-t border-[#e2e8f0]">
                                                            <div className="w-6 h-6 rounded-full overflow-hidden">
                                                                <div
                                                                    className="w-full h-full bg-cover bg-center"
                                                                    style={{ backgroundImage: `url(${post.authorAvatar})` }}
                                                                ></div>
                                                            </div>
                                                            <span className="font-body text-xs text-gray-500">
                                                                By {post.author}
                                                            </span>
                                                        </div>

                                                        {/* Tags */}
                                                        <div className="flex flex-wrap gap-1 mb-4">
                                                            {post.tags.map((tag, idx) => (
                                                                <span key={idx} className="text-xs px-2 py-0.5 bg-[#f7fafc] rounded-full text-gray-500">
                                                                    #{tag}
                                                                </span>
                                                            ))}
                                                        </div>

                                                        {/* Read More Button */}
                                                        <Link
                                                            href={`/blog/${post.id}`}
                                                            className="inline-flex items-center gap-1 text-[#d97706] font-button font-semibold text-sm hover:gap-2 transition-all group"
                                                        >
                                                            Read More
                                                            <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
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
                                        className={`transition-all duration-300 rounded-full ${currentIndex === index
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
                            {blogPosts.map((post) => (
                                <div key={post.id} className="w-full flex-shrink-0 px-2">
                                    <div className="bg-white rounded-2xl shadow-lg border border-[#e2e8f0] overflow-hidden">
                                        {/* Image */}
                                        <div className="relative h-48 overflow-hidden">
                                            <div
                                                className="absolute inset-0 bg-cover bg-center"
                                                style={{ backgroundImage: `url(${post.image})` }}
                                            >
                                                <div className="absolute inset-0 bg-black/20"></div>
                                            </div>

                                            <div
                                                className="absolute top-3 left-3 z-10 px-3 py-1 rounded-full text-xs font-semibold text-white"
                                                style={{ backgroundColor: post.color }}
                                            >
                                                {post.category}
                                            </div>

                                            {post.featured && (
                                                <div className="absolute top-3 right-3 z-10 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                                                    Featured
                                                </div>
                                            )}

                                            <button
                                                onClick={() => toggleBookmark(post.id)}
                                                className="absolute bottom-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
                                            >
                                                {bookmarkedPosts.includes(post.id) ? (
                                                    <FaBookmark className="text-[#d97706]" />
                                                ) : (
                                                    <FaRegBookmark className="text-gray-600" />
                                                )}
                                            </button>
                                        </div>

                                        {/* Content */}
                                        <div className="p-5">
                                            <h3 className="font-heading font-bold text-lg text-[#1a2a3a] mb-2">
                                                {post.title}
                                            </h3>
                                            <p className="font-body text-sm text-gray-600 mb-3">
                                                {post.excerpt}
                                            </p>

                                            <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
                                                <div className="flex items-center gap-1">
                                                    <FaCalendarAlt size={10} />
                                                    <span>{post.date}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <FaClock size={10} />
                                                    <span>{post.readTime}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 mb-3">
                                                <div className="w-6 h-6 rounded-full overflow-hidden">
                                                    <div
                                                        className="w-full h-full bg-cover bg-center"
                                                        style={{ backgroundImage: `url(${post.authorAvatar})` }}
                                                    ></div>
                                                </div>
                                                <span className="font-body text-xs text-gray-500">
                                                    By {post.author}
                                                </span>
                                            </div>

                                            <Link
                                                href={`/blog/${post.id}`}
                                                className="inline-flex items-center justify-center w-full gap-2 bg-[#d97706] text-white font-button font-semibold px-4 py-2.5 rounded-lg hover:bg-[#b65d00] transition-all"
                                            >
                                                Read More
                                                <FaArrowRight className="text-sm" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dots */}
                    {blogPosts.length > 1 && (
                        <div className="flex justify-center gap-2 mt-6">
                            {blogPosts.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`transition-all duration-300 rounded-full ${currentIndex === index
                                            ? 'w-6 h-2 bg-[#d97706]'
                                            : 'w-2 h-2 bg-[#cbd5e1] hover:bg-[#d97706]'
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* View All Blog Button */}
                <div className="text-center mt-10 md:mt-12">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-6 py-3 md:px-8 md:py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group"
                    >
                        <span>View All Articles</span>
                        <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Newsletter Banner */}
                <div className="mt-10 md:mt-12 bg-gradient-to-r from-[#1a2a3a] to-[#2d3a4a] rounded-2xl p-6 md:p-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                        <div>
                            <h4 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
                                Subscribe to Our Newsletter
                            </h4>
                            <p className="font-body text-gray-300 text-sm md:text-base">
                                Get the latest real estate news and investment tips directly in your inbox
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-3 rounded-lg font-body text-[#1a2a3a] focus:outline-none focus:ring-2 focus:ring-[#d97706] w-full sm:w-64"
                            />
                            <button className="px-6 py-3 bg-[#d97706] text-white font-button font-semibold rounded-lg hover:bg-[#b65d00] transition-all whitespace-nowrap">
                                Subscribe Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}