import Link from 'next/link';
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              Good Shepherd International School
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Providing quality education and nurturing young minds in Accra, Ghana.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-[#445df1] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#445df1] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-[#445df1] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm hover:text-[#445df1] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="text-sm hover:text-[#445df1] transition-colors">
                  Academics
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="text-sm hover:text-[#445df1] transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-sm hover:text-[#445df1] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-[#445df1] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-[#445df1]" />
                <span className="text-sm">
                  Accra, Ghana<br />
                  Plus Code: HPJ4+XW Accra
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0 text-[#445df1]" />
                <a href="tel:+233208163186" className="text-sm hover:text-[#445df1] transition-colors">
                  +233 20 816 3186
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0 text-[#445df1]" />
                <a href="mailto:info@gsis.edu.gh" className="text-sm hover:text-[#445df1] transition-colors">
                  info@gsis.edu.gh
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Opening Hours</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between">
                <span>Monday - Tuesday:</span>
                <span className="text-gray-400">6:30am - 4pm</span>
              </li>
              <li className="flex justify-between">
                <span>Wednesday:</span>
                <span className="text-gray-400">6am - 4pm</span>
              </li>
              <li className="flex justify-between">
                <span>Thursday:</span>
                <span className="text-gray-400">6am - 4pm</span>
              </li>
              <li className="flex justify-between">
                <span>Friday:</span>
                <span className="text-gray-400">6:30am - 4pm</span>
              </li>
              <li className="flex justify-between">
                <span>Weekend:</span>
                <span className="text-gray-400">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Accessibility Features */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <h4 className="text-white font-semibold mb-4">Accessibility Features</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-[#445df1] rounded-full"></div>
              <span>Wheelchair-accessible car park</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-[#445df1] rounded-full"></div>
              <span>Wheelchair-accessible entrance</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-[#445df1] rounded-full"></div>
              <span>Wheelchair-accessible seating</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-[#445df1] rounded-full"></div>
              <span>Wheelchair-accessible toilet</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} Good Shepherd International School. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

