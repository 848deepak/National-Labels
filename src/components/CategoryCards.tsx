'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Tag, 
  Award, 
  SquareStack, 
  Star, 
  Gift, 
  Sparkles 
} from 'lucide-react'

const CategoryCards = () => {
  const categories = [
    {
      name: 'Industrial Labels',
      description: 'High-quality labels for industrial applications',
      icon: Tag,
      href: '/products?category=industrial-labels',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      name: 'Name Plates',
      description: 'Custom engraved name plates and identification tags',
      icon: Award,
      href: '/products?category=name-plates',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      name: '3D Sign Boards',
      description: 'Embossed and dimensional signage solutions',
      icon: SquareStack,
      href: '/products?category=3d-signs',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      name: 'Badges',
      description: 'Professional badges and identification cards',
      icon: Star,
      href: '/products?category=badges',
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600'
    },
    {
      name: 'Mementos',
      description: 'Custom commemorative items and awards',
      icon: Gift,
      href: '/products?category=mementos',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600'
    },
    {
      name: 'Gift Items',
      description: 'Personalized gift items and keepsakes',
      icon: Sparkles,
      href: '/products?category=gift-items',
      color: 'from-pink-500 to-pink-600',
      bgColor: 'bg-pink-50',
      iconColor: 'text-pink-600'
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="section-padding gradient-bg">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-metallic-900 mb-4">
            Explore Our Product Range
          </h2>
          <p className="text-lg text-metallic-600 max-w-2xl mx-auto">
            From industrial applications to personal gifts, we offer comprehensive 
            solutions in metal design and customization
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Link href={category.href}>
                <div className={`${category.bgColor} rounded-2xl p-8 h-full border border-transparent group-hover:border-metallic-200 transition-all duration-300 group-hover:shadow-xl`}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className={`w-8 h-8 ${category.iconColor} text-white`} />
                  </div>
                  
                  <h3 className="text-xl font-display font-semibold text-metallic-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {category.name}
                  </h3>
                  
                  <p className="text-metallic-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>
                  
                  <div className="flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-300">
                    Explore Products
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Products CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link href="/products" className="btn-primary">
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CategoryCards
