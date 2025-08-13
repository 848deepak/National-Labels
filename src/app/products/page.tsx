'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Grid, List, Star } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import ProductFilters from '@/components/ProductFilters'
import { Product, Filters } from '@/types'

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = useState<Filters>({
    category: '',
    material: '',
    priceRange: [0, 10000],
    application: '',
    search: ''
  })

  // Mock data - replace with actual API call
  useEffect(() => {
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Industrial Safety Label',
        description: 'High-quality safety labels for industrial equipment and machinery',
        price: 250,
        category: 'industrial-labels',
        material: 'SS',
        application: 'Safety Equipment',
        images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'],
        specifications: {
          'Size': '100mm x 50mm',
          'Material': 'Stainless Steel',
          'Finish': 'Brushed'
        },
        customization_options: [
          { id: '1', name: 'Text Engraving', type: 'text', price_adjustment: 50 },
          { id: '2', name: 'Logo Addition', type: 'logo', price_adjustment: 100 }
        ],
        bulk_pricing: [
          { min_quantity: 10, max_quantity: 49, discount_percentage: 10 },
          { min_quantity: 50, max_quantity: 99, discount_percentage: 20 }
        ],
        created_at: '2024-01-01',
        updated_at: '2024-01-01'
      },
      {
        id: '2',
        name: 'Executive Name Plate',
        description: 'Elegant name plates for office doors and desks',
        price: 450,
        category: 'name-plates',
        material: 'Brass',
        application: 'Office',
        images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'],
        specifications: {
          'Size': '200mm x 100mm',
          'Material': 'Brass',
          'Finish': 'Polished'
        },
        customization_options: [
          { id: '1', name: 'Custom Text', type: 'text', price_adjustment: 75 },
          { id: '2', name: 'Font Selection', type: 'font', price_adjustment: 25 }
        ],
        bulk_pricing: [
          { min_quantity: 5, max_quantity: 19, discount_percentage: 15 },
          { min_quantity: 20, max_quantity: 49, discount_percentage: 25 }
        ],
        created_at: '2024-01-01',
        updated_at: '2024-01-01'
      },
      {
        id: '3',
        name: '3D Company Sign',
        description: 'Dimensional company signage with embossed text and logo',
        price: 1200,
        category: '3d-signs',
        material: 'Aluminum',
        application: 'Corporate',
        images: ['https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop'],
        specifications: {
          'Size': '600mm x 400mm',
          'Material': 'Aluminum',
          'Finish': 'Anodized'
        },
        customization_options: [
          { id: '1', name: 'Company Logo', type: 'logo', price_adjustment: 200 },
          { id: '2', name: 'Custom Text', type: 'text', price_adjustment: 150 }
        ],
        bulk_pricing: [
          { min_quantity: 2, max_quantity: 4, discount_percentage: 10 },
          { min_quantity: 5, max_quantity: 9, discount_percentage: 20 }
        ],
        created_at: '2024-01-01',
        updated_at: '2024-01-01'
      }
    ]

    setProducts(mockProducts)
    setFilteredProducts(mockProducts)
    setLoading(false)
  }, [])

  // Apply filters
  useEffect(() => {
    let filtered = products

    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    if (filters.material) {
      filtered = filtered.filter(product => product.material === filters.material)
    }

    if (filters.application) {
      filtered = filtered.filter(product => product.application === filters.application)
    }

    if (filters.search) {
      const search = filters.search || '';
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())
      )
    }

    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    )

    setFilteredProducts(filtered)
  }, [filters, products])

  const handleFilterChange = (newFilters: Partial<Filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-metallic-600 font-medium">Loading products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-metallic-50">
      {/* Header */}
      <div className="bg-white border-b border-metallic-200">
        <div className="container-custom py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-metallic-900 mb-4">
              Our Products
            </h1>
            <p className="text-xl text-metallic-600 max-w-3xl mx-auto">
              Discover our comprehensive range of premium metal designs, industrial labels, 
              and customized solutions for every application
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters filters={filters} onFilterChange={handleFilterChange} />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Search and View Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-metallic-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange({ search: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-metallic-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-metallic-600">
                  {filteredProducts.length} products found
                </span>
                <div className="flex bg-white border border-metallic-200 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-metallic-600'}`}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-metallic-600'}`}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-metallic-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-metallic-400" />
                </div>
                <h3 className="text-xl font-semibold text-metallic-900 mb-2">No products found</h3>
                <p className="text-metallic-600">Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <motion.div
                layout
                className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                  : 'space-y-4'
                }
              >
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    layout
                  >
                    <ProductCard product={product} viewMode={viewMode} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage
