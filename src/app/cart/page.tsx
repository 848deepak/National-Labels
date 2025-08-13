'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  ShoppingCart, 
  Trash2, 
  ArrowLeft, 
  Lock,
  Truck,
  Shield,
  CreditCard
} from 'lucide-react'
import { useCart } from '@/hooks/useCart'
import { useAuth } from '@/hooks/useAuth'

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const [isUpdating, setIsUpdating] = useState<string | null>(null)

  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    setIsUpdating(itemId)
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    updateQuantity(itemId, newQuantity)
    setIsUpdating(null)
  }

  const handleRemoveItem = async (itemId: string) => {
    setIsUpdating(itemId)
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    removeFromCart(itemId)
    setIsUpdating(null)
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-metallic-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-metallic-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-metallic-400" />
          </div>
          <h2 className="text-2xl font-display font-semibold text-metallic-900 mb-4">
            Your cart is empty
          </h2>
          <p className="text-metallic-600 mb-8 max-w-md mx-auto">
            Looks like you haven&apos;t added any products to your cart yet. 
            Start shopping to discover our premium metal designs and labels.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary">
              Browse Products
            </Link>
            <Link href="/" className="btn-outline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-metallic-50">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Continue Shopping
          </Link>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-metallic-900">
            Shopping Cart
          </h1>
          <p className="text-metallic-600 mt-2">
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="p-6 border-b border-metallic-200">
                <h2 className="text-xl font-semibold text-metallic-900">Cart Items</h2>
              </div>
              
              <div className="divide-y divide-metallic-200">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-6"
                    >
                      <div className="flex items-start space-x-4">
                        {/* Product Image */}
                        <div className="w-20 h-20 bg-metallic-100 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-metallic-900 mb-1">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-metallic-600 mb-2 line-clamp-2">
                            {item.product.description}
                          </p>
                          
                          {/* Customization Details */}
                          {Object.keys(item.customization).length > 0 && (
                            <div className="mb-3">
                              <p className="text-xs text-metallic-500 mb-1">Customizations:</p>
                              <div className="flex flex-wrap gap-2">
                                {Object.entries(item.customization).map(([key, value]) => (
                                  <span
                                    key={key}
                                    className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded"
                                  >
                                    {key}: {value}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Specifications */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            <span className="px-2 py-1 bg-metallic-100 text-metallic-700 text-xs rounded">
                              {item.product.material}
                            </span>
                            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded">
                              {item.product.category.replace('-', ' ')}
                            </span>
                          </div>
                        </div>

                        {/* Price and Actions */}
                        <div className="text-right flex-shrink-0">
                          <div className="text-lg font-semibold text-primary-600 mb-2">
                            ₹{item.price.toLocaleString()}
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-2 mb-3">
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              disabled={isUpdating === item.id || item.quantity <= 1}
                              className="w-8 h-8 border border-metallic-300 rounded-lg flex items-center justify-center hover:bg-metallic-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              -
                            </button>
                            <span className="w-12 text-center text-sm font-medium">
                              {isUpdating === item.id ? '...' : item.quantity}
                            </span>
                            <button
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              disabled={isUpdating === item.id}
                              className="w-8 h-8 border border-metallic-300 rounded-lg flex items-center justify-center hover:bg-metallic-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              +
                            </button>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            disabled={isUpdating === item.id}
                            className="text-red-600 hover:text-red-700 text-sm flex items-center justify-center space-x-1 disabled:opacity-50"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Cart Actions */}
              <div className="p-6 border-t border-metallic-200 bg-metallic-50">
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear Cart
                  </button>
                  <Link href="/products" className="btn-outline">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-metallic-900 mb-6">Order Summary</h2>
              
              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-metallic-600">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span>₹{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-metallic-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-metallic-600">
                  <span>GST (18%)</span>
                  <span>₹{(getTotalPrice() * 0.18).toLocaleString()}</span>
                </div>
                <div className="border-t border-metallic-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold text-metallic-900">
                    <span>Total</span>
                    <span>₹{(getTotalPrice() * 1.18).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                href={user ? '/checkout' : '/auth?redirect=/checkout'}
                className="w-full btn-primary mb-4 flex items-center justify-center space-x-2"
              >
                <Lock className="w-5 h-5" />
                <span>{user ? 'Proceed to Checkout' : 'Sign In to Checkout'}</span>
              </Link>

              {/* Trust Indicators */}
              <div className="space-y-3 text-sm text-metallic-600">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-blue-600" />
                  <span>Free shipping</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-purple-600" />
                  <span>Multiple payment options</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartPage
