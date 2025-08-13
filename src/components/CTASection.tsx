'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-metallic-900 via-primary-900 to-brass-900 text-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-metallic-100 mb-8 leading-relaxed">
              Get in touch with our expert team today. We&apos;ll help you bring your 
              vision to life with premium quality metal designs and labels.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brass-400" />
                <span className="text-metallic-100">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brass-400" />
                <span className="text-metallic-100">info@nationallabels.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-brass-400" />
                <span className="text-metallic-100">Mohali, Punjab, India</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary bg-white text-metallic-900 hover:bg-metallic-100">
                Get Free Quote
              </Link>
              <Link href="/products" className="btn-outline border-white text-white hover:bg-white hover:text-metallic-900">
                Browse Products
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
          >
            <h3 className="text-2xl font-display font-semibold mb-6">
              Quick Contact
            </h3>
            
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="input-field bg-white/20 border-white/30 text-white placeholder-metallic-200"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="input-field bg-white/20 border-white/30 text-white placeholder-metallic-200"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="input-field bg-white/20 border-white/30 text-white placeholder-metallic-200"
                />
              </div>
              <div>
                <textarea
                  placeholder="Tell us about your project"
                  rows={4}
                  className="input-field bg-white/20 border-white/30 text-white placeholder-metallic-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-primary bg-brass-600 hover:bg-brass-700"
              >
                Send Message
              </button>
            </form>

            {/* WhatsApp Quick Connect */}
            <div className="mt-6 text-center">
              <Link
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Quick Connect</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16 pt-16 border-t border-white/20"
        >
          <h3 className="text-2xl font-display font-semibold mb-4">
            Join Thousands of Satisfied Customers
          </h3>
          <p className="text-metallic-100 mb-8 max-w-2xl mx-auto">
            Experience the National Labels difference. Quality without compromise, 
            delivered with precision and care since 1983.
          </p>
          <Link href="/about" className="btn-outline border-white text-white hover:bg-white hover:text-metallic-900">
            Learn More About Us
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection
