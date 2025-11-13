'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';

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
                className="text-gray-700 hover:text-[#445df1] transition-colors font-medium"
              >
                Home
              </Link>

              {/* About Dropdown */}
              <div className="relative group">
                <button className="text-gray-700 hover:text-[#445df1] transition-colors font-medium flex items-center gap-1">
                  About
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    href="/about"
                    className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/about#history"
                    className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white transition-colors"
                  >
                    Our History
                  </Link>
                  <Link
                    href="/about#awards"
                    className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white transition-colors"
                  >
                    Awards & Achievements
                  </Link>
                </div>
              </div>

              {/* Academics Dropdown */}
              <div className="relative group">
                <button className="text-gray-700 hover:text-[#445df1] transition-colors font-medium flex items-center gap-1">
                  Academics
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link
                    href="/academics"
                    className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white transition-colors"
                  >
                    Programs
                  </Link>
                  <Link
                    href="/academics#curriculum"
                    className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white transition-colors"
                  >
                    Curriculum
                  </Link>
                  <Link
                    href="/academics#facilities"
                    className="block px-4 py-2 text-gray-700 hover:bg-[#445df1] hover:text-white transition-colors"
                  >
                    Facilities
                  </Link>
                </div>
              </div>

              <Link
                href="/admissions"
                className="text-gray-700 hover:text-[#445df1] transition-colors font-medium"
              >
                Admissions
              </Link>

              <Link
                href="/gallery"
                className="text-gray-700 hover:text-[#445df1] transition-colors font-medium"
              >
                Gallery
              </Link>

              <Link
                href="/contact"
                className="text-gray-700 hover:text-[#445df1] transition-colors font-medium"
              >
                Contact
              </Link>

              {/* CTA Button */}
              <a
                href="tel:+233208163186"
                className="flex items-center gap-2 bg-[#445df1] text-white px-4 py-2 rounded-md hover:bg-[#3347c7] transition-colors"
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
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-16 left-0 right-0 bottom-0 bg-white z-40 md:hidden overflow-y-auto transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4 space-y-1">
          <Link
            href="/"
            onClick={handleLinkClick}
            className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
          >
            Home
          </Link>

          {/* About Section */}
          <div>
            <button
              onClick={() => toggleDropdown('about')}
              className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              type="button"
            >
              <span>About</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  activeDropdown === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {activeDropdown === 'about' && (
              <div className="ml-4 mt-1 space-y-1">
                <Link
                  href="/about"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  About Us
                </Link>
                <Link
                  href="/about#history"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Our History
                </Link>
                <Link
                  href="/about#awards"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Awards & Achievements
                </Link>
              </div>
            )}
          </div>

          {/* Academics Section */}
          <div>
            <button
              onClick={() => toggleDropdown('academics')}
              className="w-full flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
              type="button"
            >
              <span>Academics</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  activeDropdown === 'academics' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {activeDropdown === 'academics' && (
              <div className="ml-4 mt-1 space-y-1">
                <Link
                  href="/academics"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Programs
                </Link>
                <Link
                  href="/academics#curriculum"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Curriculum
                </Link>
                <Link
                  href="/academics#facilities"
                  onClick={handleLinkClick}
                  className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Facilities
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/admissions"
            onClick={handleLinkClick}
            className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
          >
            Admissions
          </Link>

          <Link
            href="/gallery"
            onClick={handleLinkClick}
            className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
          >
            Gallery
          </Link>

          <Link
            href="/contact"
            onClick={handleLinkClick}
            className="block px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg font-medium"
          >
            Contact
          </Link>

          <a
            href="tel:+233208163186"
            className="flex items-center justify-center gap-2 bg-[#445df1] text-white px-4 py-3 rounded-lg hover:bg-[#3347c7] mx-4 mt-4"
          >
            <Phone className="w-4 h-4" />
            <span>Call Us: +233 20 816 3186</span>
          </a>
        </div>
      </div>
    </>
  );
}
