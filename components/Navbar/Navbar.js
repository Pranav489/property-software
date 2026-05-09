'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [openSubmenus, setOpenSubmenus] = useState({})
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
    setOpenSubmenus({})
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const toggleSubmenu = (name) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [name]: !prev[name]
    }))
  }

  const navLinks = [
    { name: 'Buy', href: '/buy', submenu: ['Residential', 'Commercial', 'Land'] },
    { name: 'Rent', href: '/rent', submenu: ['Apartments', 'Offices', 'Shops'] },
    { name: 'Commercial', href: '/commercial', submenu: ['Office Spaces', 'Retail', 'Industrial'] },
    { name: 'Plots', href: '/plots', submenu: ['Residential Plots', 'Agricultural Land', 'Industrial Land'] },
    { name: 'Post Property', href: '/post-property', highlight: true },
  ]

  const [activeSubmenu, setActiveSubmenu] = useState(null)

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#ffffff] shadow-lg py-3' 
            : 'bg-[#ffffff]/95 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 shrink-0">
              <div className="w-10 h-10 bg-[#1a2a3a] rounded-lg flex items-center justify-center">
                <span className="text-[#d97706] font-heading font-bold text-xl">NP</span>
              </div>
              <span className="font-heading font-bold text-2xl text-[#1a2a3a]">
                Nashik<span className="text-[#d97706]">Properties</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <div 
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setActiveSubmenu(link.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <Link
                    href={link.href}
                    className={`font-button text-[#1a2a3a] hover:text-[#d97706] transition-colors duration-200 ${
                      link.highlight 
                        ? 'bg-[#d97706] text-white px-5 py-2 rounded-lg hover:bg-[#b65d00] hover:text-white' 
                        : 'py-2'
                    }`}
                  >
                    {link.name}
                  </Link>
                  
                  {/* Submenu */}
                  {link.submenu && activeSubmenu === link.name && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 animate-fadeIn">
                      {link.submenu.map((item) => (
                        <Link
                          key={item}
                          href={`${link.href}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block px-4 py-2 text-[#4a5568] hover:bg-[#f7fafc] hover:text-[#d97706] font-body transition-colors"
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/login"
                className="font-button px-5 py-2 text-[#1a2a3a] hover:text-[#d97706] transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="font-button px-5 py-2 bg-[#1a2a3a] text-white rounded-lg hover:bg-[#2d3a4a] transition-colors"
              >
                Sign Up
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#f7fafc] transition-colors z-50 relative"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-[#1a2a3a] transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-full h-0.5 bg-[#1a2a3a] transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-[#1a2a3a] transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Scrollable */}
      <div 
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        ></div>
        
        {/* Menu Panel - Scrollable */}
        <div 
          className={`absolute top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl transition-transform duration-300 transform flex flex-col ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Sticky Header */}
          <div className="sticky top-0 bg-white border-b border-[#e2e8f0] px-5 py-4 z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-[#1a2a3a] rounded-lg flex items-center justify-center">
                  <span className="text-[#d97706] font-heading font-bold text-sm">NP</span>
                </div>
                <span className="font-heading font-semibold text-[#1a2a3a]">
                  Menu
                </span>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-[#f7fafc] transition-colors text-[#1a2a3a] text-xl"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-[#e2e8f0] pb-2 last:border-0">
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      className={`flex-1 font-button py-3 text-[#1a2a3a] hover:text-[#d97706] transition-colors ${
                        link.highlight ? 'text-[#d97706] font-semibold' : ''
                      }`}
                      onClick={() => !link.submenu && setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                    
                    {link.submenu && (
                      <button
                        onClick={() => toggleSubmenu(link.name)}
                        className="p-2 hover:bg-[#f7fafc] rounded-lg transition-colors text-[#1a2a3a] font-semibold"
                      >
                        {openSubmenus[link.name] ? '−' : '+'}
                      </button>
                    )}
                  </div>
                  
                  {/* Mobile Submenu - Accordion Style */}
                  {link.submenu && openSubmenus[link.name] && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-[#e2e8f0] pl-3 animate-fadeIn">
                      {link.submenu.map((item) => (
                        <Link
                          key={item}
                          href={`${link.href}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block py-2 text-sm text-[#4a5568] hover:text-[#d97706] font-body transition-colors"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile Auth Buttons */}
              <div className="flex flex-col space-y-3 pt-6 mt-4 border-t border-[#e2e8f0]">
                <Link
                  href="/login"
                  className="font-button text-center px-5 py-3 text-[#1a2a3a] hover:text-[#d97706] transition-colors border border-[#e2e8f0] rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="font-button text-center px-5 py-3 bg-[#1a2a3a] text-white rounded-lg hover:bg-[#2d3a4a] transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>

              {/* Footer Info in Mobile Menu */}
              <div className="mt-8 pt-4 pb-6 text-center">
                <p className="text-xs text-[#94a3b8] font-body">
                  © {new Date().getFullYear()} Nashik Properties
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}