'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { 
  FaPlus, 
  FaMinus, 
  FaQuestionCircle,
  FaSearch,
  FaShieldAlt,
  FaRegClock,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaArrowRight
} from 'react-icons/fa'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [isInViewport, setIsInViewport] = useState(false)
  const sectionRef = useRef(null)

  // Check if section is in viewport for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInViewport(entry.isIntersecting)
      },
      {
        threshold: 0.1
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

  const faqs = [
    {
      id: 1,
      question: "Is Nashik Properties a RERA registered platform?",
      answer: "Yes, Nashik Properties is fully compliant with RERA regulations. We are a registered real estate platform that ensures all listed properties and builders are verified as per RERA guidelines. You can check the RERA registration number on each property listing.",
      category: "legal",
      important: true
    },
    {
      id: 2,
      question: "How do I list my property for sale?",
      answer: "Listing your property is simple! Click on 'Post Property' button, fill in the property details (location, price, size, photos), verify your ownership documents, and submit. Our team will review and publish your listing within 24 hours. You can also contact our support team for assistance.",
      category: "selling",
      important: false
    },
    {
      id: 3,
      question: "Are all builders and dealers verified?",
      answer: "Yes, we have a strict verification process for all builders, developers, and dealers. We verify RERA registration, GST details, company registration, and past project track record before onboarding. This ensures you deal only with trusted partners.",
      category: "builders",
      important: true
    },
    {
      id: 4,
      question: "What documents are required for property purchase?",
      answer: "Key documents include: Sale Deed, Title Deed, Encumbrance Certificate, Property Tax Receipts, RERA Registration, Approved Building Plan, Occupancy Certificate, and No Objection Certificates. Our legal team assists with complete document verification.",
      category: "legal",
      important: false
    },
    {
      id: 5,
      question: "Can I get home loan assistance?",
      answer: "Absolutely! We have partnerships with 20+ leading banks and NBFCs including SBI, HDFC, ICICI, Axis, and Bajaj Finance. Our loan experts help you compare interest rates, check eligibility, and complete documentation. You can get loan approval within 7-10 days.",
      category: "finance",
      important: false
    },
    {
      id: 6,
      question: "What are the charges for using Nashik Properties?",
      answer: "For buyers/tenants, our service is completely free. For sellers, we charge a nominal commission (1-2%) only upon successful sale. Builders and dealers have customized partnership plans. Posting properties is free, and you only pay when you get results!",
      category: "pricing",
      important: true
    },
    {
      id: 7,
      question: "How is my personal information protected?",
      answer: "We use 256-bit SSL encryption for all data transmission. Your personal information is never shared with third parties without your consent. We comply with data protection laws and have strict privacy policies. You can control your privacy settings anytime.",
      category: "security",
      important: false
    },
    {
      id: 8,
      question: "What is the property verification process?",
      answer: "Our verification includes: Legal title check, physical site inspection, document verification, ownership validation, and encumbrance check. We also verify property tax receipts and building approvals. Verified properties get a 'Trusted' badge.",
      category: "legal",
      important: true
    },
    {
      id: 9,
      question: "Can I negotiate the property price?",
      answer: "Yes, you can negotiate directly with the seller/builder through our platform. Our team can also assist with price negotiation based on market rates and property condition. We provide price comparison tools to help you make informed decisions.",
      category: "buying",
      important: false
    },
    {
      id: 10,
      question: "What after-sales services do you provide?",
      answer: "We provide comprehensive after-sales support including: possession assistance, registry documentation, utility connection setup, property management services, and legal handholding. Our support team is available 24/7 for any queries post-purchase.",
      category: "services",
      important: false
    },
    {
      id: 11,
      question: "How long does it take to sell a property?",
      answer: "Average selling time varies by property type and location. Typically, residential properties sell in 30-60 days, commercial in 45-90 days, and land in 60-120 days. Our marketing reach and buyer database help accelerate the process.",
      category: "selling",
      important: false
    },
    {
      id: 12,
      question: "Do you offer property management services?",
      answer: "Yes! For NRI and outstation property owners, we offer complete property management services including tenant finding, rent collection, maintenance, legal compliance, and property upkeep. Contact our property management team for details.",
      category: "services",
      important: false
    }
  ]

  const categories = [
    { id: 'all', label: 'All Questions', icon: <FaQuestionCircle /> },
    { id: 'legal', label: 'Legal', icon: <FaShieldAlt /> },
    { id: 'buying', label: 'Buying', icon: null },
    { id: 'selling', label: 'Selling', icon: null },
    { id: 'finance', label: 'Finance', icon: null },
    { id: 'builders', label: 'Builders', icon: null },
    { id: 'pricing', label: 'Pricing', icon: null },
    { id: 'security', label: 'Security', icon: null },
    { id: 'services', label: 'Services', icon: null }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <section 
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-[#f7fafc] to-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <div className="flex justify-center items-center gap-2 mb-3">
            <FaQuestionCircle className="text-[#d97706] text-2xl" />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a2a3a]">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="font-body text-[#4a5568] text-sm sm:text-base max-w-2xl mx-auto">
            Find answers to common questions about buying, selling, and investing in real estate
          </p>
          <div className="w-20 h-1 bg-[#d97706] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8 md:mb-10">
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search your question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-[#e2e8f0] rounded-xl font-body text-[#1a2a3a] focus:outline-none focus:border-[#d97706] transition-colors shadow-sm"
            />
          </div>
        </div>

        {/* Category Filters - Desktop */}
        <div className="hidden md:flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-button text-sm transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-[#d97706] text-white shadow-lg'
                  : 'bg-white text-[#4a5568] hover:bg-[#f7fafc] border border-[#e2e8f0]'
              }`}
            >
              {category.icon && <span className="text-sm">{category.icon}</span>}
              {category.label}
            </button>
          ))}
        </div>

        {/* Category Filters - Mobile Scrollable */}
        <div className="md:hidden overflow-x-auto pb-2 mb-6 -mx-4 px-4">
          <div className="flex gap-2 min-w-max">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full font-button text-xs whitespace-nowrap transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-[#d97706] text-white shadow-lg'
                    : 'bg-white text-[#4a5568] hover:bg-[#f7fafc] border border-[#e2e8f0]'
                }`}
              >
                {category.icon && <span className="text-xs">{category.icon}</span>}
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-body text-gray-500">No questions found. Try a different search term.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <div
                  key={faq.id}
                  className={`bg-white rounded-xl shadow-md border border-[#e2e8f0] overflow-hidden transition-all duration-300 ${
                    isInViewport ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {/* Question */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-5 md:px-6 py-4 md:py-5 flex justify-between items-center text-left hover:bg-[#f7fafc] transition-colors group"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      {faq.important && (
                        <div className="hidden sm:block w-1.5 h-1.5 bg-[#d97706] rounded-full mt-2 flex-shrink-0"></div>
                      )}
                      <span className={`font-heading font-semibold text-base md:text-lg text-[#1a2a3a] pr-2 group-hover:text-[#d97706] transition-colors ${
                        faq.important ? 'font-bold' : ''
                      }`}>
                        {faq.question}
                      </span>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {openIndex === index ? (
                        <FaMinus className="text-[#d97706] text-sm" />
                      ) : (
                        <FaPlus className="text-[#d97706] text-sm" />
                      )}
                    </div>
                  </button>

                  {/* Answer */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      openIndex === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="px-5 md:px-6 pb-4 md:pb-5 pt-2">
                      <div className="border-t border-[#e2e8f0] pt-4">
                        <p className="font-body text-sm md:text-base text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 md:mt-16 bg-gradient-to-r from-[#1a2a3a] to-[#2d3a4a] rounded-2xl p-6 md:p-8">
          <div className="text-center mb-6">
            <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
              Still have questions?
            </h3>
            <p className="font-body text-gray-300 text-sm md:text-base">
              Can't find the answer you're looking for? Please contact our support team.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#d97706] text-white font-button font-semibold px-5 py-2.5 md:px-6 md:py-3 rounded-lg hover:bg-[#b65d00] transition-all duration-300 group"
            >
              <FaEnvelope />
              <span>Email Support</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="https://wa.me/1234567890"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-button font-semibold px-5 py-2.5 md:px-6 md:py-3 rounded-lg hover:bg-[#20b859] transition-all duration-300"
            >
              <FaWhatsapp className="text-lg" />
              <span>WhatsApp Chat</span>
            </Link>
            <Link
              href="tel:+911234567890"
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-button font-semibold px-5 py-2.5 md:px-6 md:py-3 rounded-lg hover:bg-white/30 transition-all duration-300"
            >
              <FaPhone />
              <span>Call Us</span>
            </Link>
          </div>

          {/* Support Hours */}
          <div className="flex justify-center items-center gap-2 mt-6 text-center">
            <FaRegClock className="text-[#d97706] text-sm" />
            <span className="font-body text-xs text-gray-300">
              Support available: Mon-Sat, 9 AM - 8 PM IST
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 text-center">
          <p className="font-body text-sm text-gray-500">
            For more information, visit our <Link href="/help-center" className="text-[#d97706] hover:underline">Help Center</Link> or read our <Link href="/terms" className="text-[#d97706] hover:underline">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </section>
  )
}