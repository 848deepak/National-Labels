'use client'

import { motion } from 'framer-motion'
import { 
  Settings, 
  Palette, 
  Truck, 
  Shield, 
  Clock, 
  Users 
} from 'lucide-react'

const FeaturesSection = () => {
  const features = [
    {
      icon: Settings,
      title: 'Custom Design',
      description: 'Tailored solutions to meet your specific requirements with precision engineering',
      color: 'text-primary-600'
    },
    {
      icon: Palette,
      title: 'Material Variety',
      description: 'Choose from stainless steel, brass, aluminum, and copper for your projects',
      color: 'text-brass-600'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick turnaround times with nationwide shipping and tracking',
      color: 'text-green-600'
    },
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: '40+ years of experience ensuring premium quality and durability',
      color: 'text-blue-600'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your inquiries and orders',
      color: 'text-purple-600'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Skilled craftsmen and designers dedicated to excellence',
      color: 'text-red-600'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-metallic-900 mb-4">
            Why Choose National Labels?
          </h2>
          <p className="text-lg text-metallic-600 max-w-3xl mx-auto">
            We combine traditional craftsmanship with modern technology to deliver 
            exceptional products that stand the test of time
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-metallic-50 to-metallic-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className={`w-10 h-10 ${feature.color}`} />
              </div>
              
              <h3 className="text-xl font-display font-semibold text-metallic-900 mb-3">
                {feature.title}
              </h3>
              
              <p className="text-metallic-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-primary-600 to-brass-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold mb-2">40+</div>
              <div className="text-primary-100">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold mb-2">10K+</div>
              <div className="text-primary-100">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold mb-2">50K+</div>
              <div className="text-primary-100">Products Delivered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-display font-bold mb-2">24/7</div>
              <div className="text-primary-100">Customer Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturesSection
