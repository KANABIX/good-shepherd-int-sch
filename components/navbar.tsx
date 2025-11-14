'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Close menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 z-50" onClick={handleLinkClick}>
              <div className="text-[#445df1] font-bold text-xl md:text-2xl">
                GSIS
              </div>
              <div className="hidden sm:block">
                <div className="text-xs md:text-sm font-semibold text-gray-800 leading-tight">
                  Good Shepherd
                </div>
                <div className="text-xs text-gray-600 leading-tight">
                  International School
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-[#445df1] transition-all duration-200 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#445df1] hover:after:w-full after:transition-all after:duration-300"
            >
              Home
            </Link>

            {/* About Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-[#445df1] transition-all duration-200 font-medium flex items-center gap-1 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#445df1] hover:after:w-full after:transition-all after:duration-300">
                About
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-2">
                <Link
                  href="/about"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white hover:pl-6 transition-all duration-200"
                >
                  About Us
                </Link>
                <Link
                  href="/about#history"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white hover:pl-6 transition-all duration-200"
                >
                  Our History
                </Link>
                <Link
                  href="/about#awards"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white hover:pl-6 transition-all duration-200"
                >
                  Awards & Achievements
                </Link>
              </div>
            </div>

            {/* Academics Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-[#445df1] transition-all duration-200 font-medium flex items-center gap-1 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#445df1] hover:after:w-full after:transition-all after:duration-300">
                Academics
                <ChevronDown className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform group-hover:translate-y-0 translate-y-2">
                <Link
                  href="/academics"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white hover:pl-6 transition-all duration-200"
                >
                  Programs
                </Link>
                <Link
                  href="/academics#curriculum"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white hover:pl-6 transition-all duration-200"
                >
                  Curriculum
                </Link>
                <Link
                  href="/academics#facilities"
                  className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white hover:pl-6 transition-all duration-200"
                >
                  Facilities
                </Link>
              </div>
            </div>

            <Link
              href="/admissions"
              className="text-gray-700 hover:text-[#445df1] transition-all duration-200 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#445df1] hover:after:w-full after:transition-all after:duration-300"
            >
              Admissions
            </Link>

            <Link
              href="/gallery"
              className="text-gray-700 hover:text-[#445df1] transition-all duration-200 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#445df1] hover:after:w-full after:transition-all after:duration-300"
            >
              Gallery
            </Link>

            <Link
              href="/contact"
              className="text-gray-700 hover:text-[#445df1] transition-all duration-200 font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#445df1] hover:after:w-full after:transition-all after:duration-300"
            >
              Contact
            </Link>

            {/* CTA Button */}
            <a
              href="tel:+233208163186"
              className="flex items-center gap-2 bg-[#445df1] text-white px-4 py-2 rounded-md hover:bg-[#3347c7] hover:scale-105 hover:shadow-lg transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden lg:inline">Call Us</span>
            </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-[#445df1] transition-colors z-50 p-2"
              aria-label="Toggle menu"
              type="button"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-16 left-0 right-0 bottom-0 bg-white z-40 md:hidden overflow-y-auto"
          >
            <motion.div 
              className="p-4 space-y-1"
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.05,
                  },
                },
              }}
            >
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <Link
              href="/"
              onClick={handleLinkClick}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#445df1] rounded-lg font-medium transition-all duration-200"
            >
              Home
            </Link>
          </motion.div>

          {/* About Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <button
              onClick={() => toggleDropdown('about')}
              className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#445df1] rounded-lg font-medium transition-all duration-200"
              type="button"
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  activeDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {activeDropdown === 'about' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="ml-4 mt-1 space-y-1 overflow-hidden"
                >
                  <Link
                    href="/about"
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-[#445df1] rounded-lg transition-all duration-200"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/about#history"
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-[#445df1] rounded-lg transition-all duration-200"
                  >
                    Our History
                  </Link>
                  <Link
                    href="/about#awards"
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-[#445df1] rounded-lg transition-all duration-200"
                  >
                    Awards & Achievements
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Academics Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <button
              onClick={() => toggleDropdown('academics')}
              className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#445df1] rounded-lg font-medium transition-all duration-200"
              type="button"
            >
              <span>Academics</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  activeDropdown === 'academics' ? 'rotate-180' : ''
                }`}
              />
            </button>
            <AnimatePresence>
              {activeDropdown === 'academics' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="ml-4 mt-1 space-y-1 overflow-hidden"
                >
                  <Link
                    href="/academics"
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-[#445df1] rounded-lg transition-all duration-200"
                  >
                    Programs
                  </Link>
                  <Link
                    href="/academics#curriculum"
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-[#445df1] rounded-lg transition-all duration-200"
                  >
                    Curriculum
                  </Link>
                  <Link
                    href="/academics#facilities"
                    onClick={handleLinkClick}
                    className="block px-4 py-2 text-gray-600 hover:bg-gray-100 hover:text-[#445df1] rounded-lg transition-all duration-200"
                  >
                    Facilities
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <Link
              href="/admissions"
              onClick={handleLinkClick}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#445df1] rounded-lg font-medium transition-all duration-200"
            >
              Admissions
            </Link>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <Link
              href="/gallery"
              onClick={handleLinkClick}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#445df1] rounded-lg font-medium transition-all duration-200"
            >
              Gallery
            </Link>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <Link
              href="/contact"
              onClick={handleLinkClick}
              className="block px-4 py-3 text-gray-700 hover:bg-gray-100 hover:text-[#445df1] rounded-lg font-medium transition-all duration-200"
            >
              Contact
            </Link>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0 },
            }}
          >
            <a
              href="tel:+233208163186"
              className="flex items-center justify-center gap-2 bg-[#445df1] text-white px-4 py-3 rounded-lg hover:bg-[#3347c7] hover:scale-105 transition-all duration-200 mx-4 mt-4"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us: +233 20 816 3186</span>
            </a>
          </motion.div>
        </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
