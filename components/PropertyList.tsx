'use client'

import { useState } from 'react'
import PropertyCard from './PropertyCard'
import FilterBar from './FilterBar'
import { Property } from '@/lib/types'

interface PropertyListProps {
  properties: Property[]
}

export default function PropertyList({ properties }: PropertyListProps) {
  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [sortBy, setSortBy] = useState('recommended')

  const handleFilterChange = (filters: any) => {
    let filtered = [...properties]

    // Price filter
    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.pricePerNight <= filters.maxPrice)
    }

    // Rating filter
    if (filters.minRating) {
      filtered = filtered.filter(p => p.rating >= filters.minRating)
    }

    // Property type filter
    if (filters.propertyTypes.length > 0) {
      filtered = filtered.filter(p => filters.propertyTypes.includes(p.type))
    }

    // Amenities filter
    if (filters.amenities.length > 0) {
      filtered = filtered.filter(p =>
        filters.amenities.every((amenity: string) => p.amenities.includes(amenity))
      )
    }

    // Sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight)
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    }

    setFilteredProperties(filtered)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h2 className="text-2xl font-bold mb-4 md:mb-0">
          {filteredProperties.length} properties found
        </h2>
        <div className="flex items-center space-x-4">
          <label className="text-gray-700 font-medium">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value)
              handleFilterChange({
                maxPrice: null,
                minRating: 0,
                propertyTypes: [],
                amenities: []
              })
            }}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price (Low to High)</option>
            <option value="price-high">Price (High to Low)</option>
            <option value="rating">Guest Rating</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <FilterBar onFilterChange={handleFilterChange} />
        </div>
        <div className="lg:col-span-3">
          <div className="space-y-4">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
