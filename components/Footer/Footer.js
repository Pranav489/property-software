'use client'

import Link from 'next/link'
import { useState } from 'react'
import { 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin, 
  FaYoutube,
  FaArrowUp,
  FaEnvelope,
  FaBuilding,
  FaHome,
  FaStore,
  FaChartLine,
  FaFileAlt,
  FaCalculator,
  FaShieldAlt,
  FaRegNewspaper
} from 'react-icons/fa'
import { MdRealEstateAgent, MdOutlineContactPage } from 'react-icons/md'
import { GiFarmTractor, GiOfficeChair } from 'react-icons/gi'
import { IoMdPricetag } from 'react-icons/io'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail('')
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  const footerSections = {
    company: {
      title: 'Company',
      icon: <FaBuilding className="inline mr-2" />,
      links: [
        { name: 'About Us', href: '/about', icon: <MdRealEstateAgent className="inline mr-2 text-sm" /> },
        { name: 'Careers', href: '/careers', icon: <FaChartLine className="inline mr-2 text-sm" /> },
        { name: 'Press', href: '/press', icon: <FaRegNewspaper className="inline mr-2 text-sm" /> },
        { name: 'Blog', href: '/blog', icon: <FaFileAlt className="inline mr-2 text-sm" /> },
        { name: 'Contact', href: '/contact', icon: <MdOutlineContactPage className="inline mr-2 text-sm" /> },
      ]
    },
    explore: {
      title: 'Explore',
      icon: <FaHome className="inline mr-2" />,
      links: [
        { name: 'Residential Projects', href: '/residential', icon: <FaHome className="inline mr-2 text-sm" /> },
        { name: 'Commercial Spaces', href: '/commercial', icon: <FaStore className="inline mr-2 text-sm" /> },
        { name: 'Agricultural Land', href: '/agricultural-land', icon: <GiFarmTractor className="inline mr-2 text-sm" /> },
        { name: 'Plots for Sale', href: '/plots', icon: <IoMdPricetag className="inline mr-2 text-sm" /> },
        { name: 'Rental Properties', href: '/rent', icon: <GiOfficeChair className="inline mr-2 text-sm" /> },
      ]
    },
    resources: {
      title: 'Resources',
      icon: <FaCalculator className="inline mr-2" />,
      links: [
        { name: 'Buyer Guides', href: '/guides/buyers', icon: <FaFileAlt className="inline mr-2 text-sm" /> },
        { name: 'Seller Tips', href: '/guides/sellers', icon: <FaChartLine className="inline mr-2 text-sm" /> },
        { name: 'Builder Resources', href: '/resources/builders', icon: <FaBuilding className="inline mr-2 text-sm" /> },
        { name: 'EMI Calculator', href: '/calculators/emi', icon: <FaCalculator className="inline mr-2 text-sm" /> },
        { name: 'Property Valuation', href: '/valuation', icon: <IoMdPricetag className="inline mr-2 text-sm" /> },
      ]
    },
    legal: {
      title: 'Legal',
      icon: <FaShieldAlt className="inline mr-2" />,
      links: [
        { name: 'Privacy Policy', href: '/privacy', icon: <FaShieldAlt className="inline mr-2 text-sm" /> },
        { name: 'Terms of Service', href: '/terms', icon: <FaFileAlt className="inline mr-2 text-sm" /> },
        { name: 'Cookie Policy', href: '/cookies', icon: <FaShieldAlt className="inline mr-2 text-sm" /> },
        { name: 'Disclaimer', href: '/disclaimer', icon: <FaFileAlt className="inline mr-2 text-sm" /> },
        { name: 'Sitemap', href: '/sitemap', icon: <FaHome className="inline mr-2 text-sm" /> },
      ]
    }
  }

  const socialLinks = [
    { name: 'Facebook', icon: <FaFacebook size={20} />, href: 'https://facebook.com', color: 'hover:bg-[#1877f2]' },
    { name: 'Twitter', icon: <FaTwitter size={20} />, href: 'https://twitter.com', color: 'hover:bg-[#1da1f2]' },
    { name: 'Instagram', icon: <FaInstagram size={20} />, href: 'https://instagram.com', color: 'hover:bg-[#e4405f]' },
    { name: 'LinkedIn', icon: <FaLinkedin size={20} />, href: 'https://linkedin.com', color: 'hover:bg-[#0077b5]' },
    { name: 'YouTube', icon: <FaYoutube size={20} />, href: 'https://youtube.com', color: 'hover:bg-[#ff0000]' },
  ]

  const partnerLogos = [
    { name: 'CREDAI', bg: '#1a2a3a', icon: <FaBuilding className="mr-2" /> },
    { name: 'NAR India', bg: '#2d3a4a', icon: <MdRealEstateAgent className="mr-2" /> },
    { name: 'RERA', bg: '#d97706', icon: <FaShieldAlt className="mr-2" /> },
    { name: 'CII', bg: '#1a2a3a', icon: <FaChartLine className="mr-2" /> },
  ]

  return (
    <footer className="bg-[#1a2a3a] text-[#e5e7eb]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        
        {/* Top Section with Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12 mb-8 border-b border-[#2d3a4a]">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[#d97706] rounded-lg flex items-center justify-center">
                <span className="text-[#1a2a3a] font-heading font-bold text-xl">EH</span>
              </div>
              <span className="font-heading font-bold text-2xl text-white">
                Nashik<span className="text-[#d97706]">Properties</span>
              </span>
            </div>
            <p className="font-body text-[#cbd5e1] mb-4 leading-relaxed">
              India's most trusted property marketplace connecting buyers, sellers, 
              builders, and dealers. Find your dream home, commercial space, or 
              investment property with ease.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-[#2d3a4a] rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-200 ${social.color}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-xl text-white mb-4 flex items-center">
              <FaEnvelope className="mr-2 text-[#d97706]" />
              Subscribe to Newsletter
            </h3>
            <p className="font-body text-[#cbd5e1] mb-4">
              Get latest property updates, investment tips, and exclusive deals directly in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 bg-[#2d3a4a] border border-[#4a5568] rounded-lg text-white font-body placeholder:text-[#94a3b8] focus:outline-none focus:border-[#d97706] transition-colors"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#d97706] text-white font-button font-semibold rounded-lg hover:bg-[#b65d00] transition-all duration-200 hover:scale-105"
              >
                Subscribe
              </button>
            </form>
            {isSubscribed && (
              <p className="mt-3 text-[#10b981] font-body text-sm animate-fadeIn flex items-center">
                ✓ Thanks for subscribing! Check your inbox.
              </p>
            )}
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
          {Object.values(footerSections).map((section) => (
            <div key={section.title}>
              <h4 className="font-heading font-semibold text-white text-lg mb-4 flex items-center">
                {section.icon}
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="font-body text-[#cbd5e1] hover:text-[#d97706] transition-colors duration-200 text-sm flex items-center group"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity mr-2">
                        {link.icon}
                      </span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Partner Section */}
        <div className="py-8 border-t border-b border-[#2d3a4a] mb-8">
          <p className="font-body text-center text-[#94a3b8] text-sm mb-4">
            Trusted by leading industry partners
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {partnerLogos.map((partner) => (
              <div
                key={partner.name}
                className="px-6 py-3 rounded-lg font-heading font-semibold text-white text-sm tracking-wider flex items-center transition-all duration-200 hover:scale-105 cursor-default"
                style={{ backgroundColor: partner.bg }}
              >
                {partner.icon}
                {partner.name}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="font-body text-[#94a3b8] text-sm flex items-center gap-2">
            © {new Date().getFullYear()} Nashik Properties. All rights reserved. | Made with 
            <span className="text-red-500">❤️</span> 
            for property seekers
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/privacy" className="font-body text-[#94a3b8] hover:text-[#d97706] text-sm transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="font-body text-[#94a3b8] hover:text-[#d97706] text-sm transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="font-body text-[#94a3b8] hover:text-[#d97706] text-sm transition-colors">
              Cookies
            </Link>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-body text-[#94a3b8] hover:text-[#d97706] text-sm transition-colors flex items-center gap-1"
            >
              <FaArrowUp size={12} />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}