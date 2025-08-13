'use client'

import Link from 'next/link'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ArrowUp
} from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-metallic-900 text-white">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-brass-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">NL</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-bold">National Labels</h3>
                <p className="text-metallic-300 text-sm">Since 1983</p>
              </div>
            </div>
            <p className="text-metallic-300 mb-6 leading-relaxed">
              Premium manufacturer of customized metal designs, industrial labels, 
              name plates, and 3D embossed signs. Quality without compromise for over 40 years.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary-400" />
                <span className="text-metallic-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary-400" />
                <span className="text-metallic-300">info@nationallabels.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-primary-400" />
                <span className="text-metallic-300">Mohali, Punjab, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Get Quote
                </Link>
              </li>
              <li>
                <Link href="/customization" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Customization Tool
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="text-lg font-display font-semibold mb-6">Categories</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/products?category=industrial-labels" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Industrial Labels
                </Link>
              </li>
              <li>
                <Link href="/products?category=name-plates" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Name Plates
                </Link>
              </li>
              <li>
                <Link href="/products?category=3d-signs" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  3D Sign Boards
                </Link>
              </li>
              <li>
                <Link href="/products?category=badges" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Badges
                </Link>
              </li>
              <li>
                <Link href="/products?category=mementos" className="text-metallic-300 hover:text-primary-400 transition-colors duration-200">
                  Mementos
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-metallic-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-metallic-400 text-sm mb-4 md:mb-0">
              © 2024 National Labels. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <Link href="#" className="w-10 h-10 bg-metallic-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-metallic-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-metallic-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="w-10 h-10 bg-metallic-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="w-6 h-6" />
      </motion.button>
    </footer>
  )
}

export default Footer
