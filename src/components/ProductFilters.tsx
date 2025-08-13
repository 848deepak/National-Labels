'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, X } from 'lucide-react'

import type { Filters } from '@/types';

interface ProductFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Partial<Filters>) => void;
}

const ProductFilters = ({ filters, onFilterChange }: ProductFiltersProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const categories = [
    { value: 'industrial-labels', label: 'Industrial Labels' },
    { value: 'name-plates', label: 'Name Plates' },
    { value: '3d-signs', label: '3D Sign Boards' },
    { value: 'badges', label: 'Badges' },
    { value: 'mementos', label: 'Mementos' },
    { value: 'gift-items', label: 'Gift Items' }
  ]

  const materials = [
    { value: 'SS', label: 'Stainless Steel' },
    { value: 'Brass', label: 'Brass' },
    { value: 'Aluminum', label: 'Aluminum' },
    { value: 'Copper', label: 'Copper' }
  ]

  const applications = [
    'Safety Equipment',
    'Office',
    'Corporate',
    'Industrial',
    'Personal',
    'Awards',
    'Identification'
  ]

  const handleFilterChange = (key: keyof Filters, value: Filters[keyof Filters]) => {
    onFilterChange({ [key]: value });
  }

  const clearFilters = () => {
    onFilterChange({
      category: '',
      material: '',
      priceRange: [0, 10000],
      application: ''
    })
  }

  const hasActiveFilters = Boolean(filters.category || filters.material || filters.application || 
    filters.priceRange[0] > 0 || filters.priceRange[1] < 10000)

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="w-full btn-secondary flex items-center justify-center space-x-2"
        >
          <Filter className="w-5 h-5" />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
          )}
        </button>
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:block">
        <FilterContent
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
          categories={categories}
          materials={materials}
          applications={applications}
        />
      </div>

      {/* Mobile Filter Modal */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileOpen(false)} />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl"
          >
            <div className="p-4 border-b border-metallic-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-2 hover:bg-metallic-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 overflow-y-auto h-full">
              <FilterContent
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={clearFilters}
                hasActiveFilters={hasActiveFilters}
                categories={categories}
                materials={materials}
                applications={applications}
              />
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}

interface FilterContentProps {
  filters: Filters;
  onFilterChange: (key: keyof Filters, value: Filters[keyof Filters]) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  categories: { value: string; label: string }[];
  materials: { value: string; label: string }[];
  applications: string[];
}

const FilterContent = ({
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
  categories,
  materials,
  applications,
}: FilterContentProps) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-metallic-900">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-medium text-metallic-900 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.value} className="flex items-center space-x-2">
              <input
                type="radio"
                name="category"
                value={category.value}
                checked={filters.category === category.value}
                onChange={(e) => onFilterChange('category', e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-metallic-700">{category.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Material Filter */}
      <div>
        <h4 className="font-medium text-metallic-900 mb-3">Material</h4>
        <div className="space-y-2">
          {materials.map((material) => (
            <label key={material.value} className="flex items-center space-x-2">
              <input
                type="radio"
                name="material"
                value={material.value}
                checked={filters.material === material.value}
                onChange={(e) => onFilterChange('material', e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-metallic-700">{material.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <h4 className="font-medium text-metallic-900 mb-3">Price Range</h4>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.priceRange[0]}
              onChange={(e) => onFilterChange('priceRange', [Number(e.target.value), filters.priceRange[1]])}
              className="w-full px-3 py-2 border border-metallic-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
            <span className="text-metallic-500">to</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.priceRange[1]}
              onChange={(e) => onFilterChange('priceRange', [filters.priceRange[0], Number(e.target.value)])}
              className="w-full px-3 py-2 border border-metallic-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          <div className="text-xs text-metallic-500">
            Range: ₹0 - ₹10,000
          </div>
        </div>
      </div>

      {/* Application Filter */}
      <div>
        <h4 className="font-medium text-metallic-900 mb-3">Application</h4>
        <div className="space-y-2">
          {applications.map((application: string) => (
            <label key={application} className="flex items-center space-x-2">
              <input
                type="radio"
                name="application"
                value={application}
                checked={filters.application === application}
                onChange={(e) => onFilterChange('application', e.target.value)}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-metallic-700">{application}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Quick Price Presets */}
      <div>
        <h4 className="font-medium text-metallic-900 mb-3">Quick Price</h4>
        <div className="grid grid-cols-2 gap-2">
          {([
            { label: 'Under ₹500', range: [0, 500] as [number, number] },
            { label: '₹500 - ₹1000', range: [500, 1000] as [number, number] },
            { label: '₹1000 - ₹2000', range: [1000, 2000] as [number, number] },
            { label: 'Over ₹2000', range: [2000, 10000] as [number, number] }
          ]).map((preset) => (
            <button
              key={preset.label}
              onClick={() => onFilterChange('priceRange', preset.range)}
              className={`px-3 py-2 text-xs rounded-lg border transition-colors duration-200 ${
                filters.priceRange[0] === preset.range[0] && filters.priceRange[1] === preset.range[1]
                  ? 'bg-primary-100 border-primary-300 text-primary-700'
                  : 'bg-white border-metallic-300 text-metallic-700 hover:bg-metallic-50'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductFilters
