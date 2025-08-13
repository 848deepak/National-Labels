'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ShoppingCart, 
  Pencil, 
  Star, 
  Eye,
  Heart
} from 'lucide-react'
import { Product } from '@/types'
import { useCart } from '@/hooks/useCart'

interface ProductCardProps {
  product: Product
  viewMode: 'grid' | 'list'
}

const ProductCard = ({ product, viewMode }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const handleCustomize = () => {
    // Navigate to customization tool
    window.location.href = `/customization/${product.id}`
  }

  if (viewMode === 'list') {
    return (
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
      >
        <div className="flex flex-col md:flex-row">
          {/* Product Image */}
          <div className="md:w-48 h-48 md:h-auto">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover rounded-l-xl md:rounded-l-xl md:rounded-r-none"
            />
          </div>

          {/* Product Details */}
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-display font-semibold text-metallic-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-metallic-600 mb-3">{product.description}</p>
                
                {/* Specifications */}
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="px-3 py-1 bg-metallic-100 text-metallic-700 rounded-full text-sm">
                    {product.material}
                  </span>
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {product.category.replace('-', ' ')}
                  </span>
                  <span className="px-3 py-1 bg-brass-100 text-brass-700 rounded-full text-sm">
                    {product.application}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-display font-bold text-primary-600 mb-2">
                  ₹{product.price.toLocaleString()}
                </div>
                <div className="flex items-center justify-end mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < 4 ? 'text-yellow-400 fill-current' : 'text-metallic-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex items-center space-x-2">
                <label className="text-sm text-metallic-600">Qty:</label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="border border-metallic-300 rounded px-2 py-1 text-sm"
                >
                  {[1, 2, 3, 4, 5, 10, 20, 50].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={handleAddToCart}
                className="btn-primary flex-1 sm:flex-none flex items-center justify-center space-x-2"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
              
              <button
                onClick={handleCustomize}
                className="btn-outline flex-1 sm:flex-none flex items-center justify-center space-x-2"
              >
                <Pencil className="w-4 h-4" />
                <span>Customize</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  // Grid View
  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Quick Actions Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/20 flex items-center justify-center space-x-2"
        >
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary-50 transition-colors duration-200">
            <Eye className="w-5 h-5 text-metallic-700" />
          </button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary-50 transition-colors duration-200">
            <Heart className="w-5 h-5 text-metallic-700" />
          </button>
        </motion.div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-primary-600 text-white text-xs rounded-full">
            {product.category.replace('-', ' ')}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="font-display font-semibold text-metallic-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-metallic-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Specifications */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2 py-1 bg-metallic-100 text-metallic-700 rounded text-xs">
            {product.material}
          </span>
          <span className="px-2 py-1 bg-brass-100 text-brass-700 rounded text-xs">
            {product.application}
          </span>
        </div>

        {/* Price and Rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-xl font-display font-bold text-primary-600">
            ₹{product.price.toLocaleString()}
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-metallic-600">4.8</span>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <button
            onClick={handleAddToCart}
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
          
          <button
            onClick={handleCustomize}
            className="w-full btn-outline flex items-center justify-center space-x-2"
          >
            <Pencil className="w-4 h-4" />
            <span>Customize</span>
          </button>
        </div>

        {/* Bulk Pricing Info */}
        {product.bulk_pricing.length > 0 && (
          <div className="mt-3 text-xs text-metallic-500 text-center">
            Bulk discounts available
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default ProductCard
