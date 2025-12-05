'use client'

import { useState } from 'react'
import { FaFilter } from 'react-icons/fa'

interface FilterBarProps {
  onFilterChange: (filters: any) => void
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const [maxPrice, setMaxPrice] = useState(500)
  const [minRating, setMinRating] = useState(0)
  const [propertyTypes, setPropertyTypes] = useState<string[]>([])
  const [amenities, setAmenities] = useState<string[]>([])

  const handleFilterUpdate = (
    newMaxPrice: number = maxPrice,
    newMinRating: number = minRating,
    newPropertyTypes: string[] = propertyTypes,
    newAmenities: string[] = amenities
  ) => {
    onFilterChange({
      maxPrice: newMaxPrice,
      minRating: newMinRating,
      propertyTypes: newPropertyTypes,
      amenities: newAmenities,
    })
  }

  const handlePropertyTypeChange = (type: string) => {
    const newTypes = propertyTypes.includes(type)
      ? propertyTypes.filter(t => t !== type)
      : [...propertyTypes, type]
    setPropertyTypes(newTypes)
    handleFilterUpdate(maxPrice, minRating, newTypes, amenities)
  }

  const handleAmenityChange = (amenity: string) => {
    const newAmenities = amenities.includes(amenity)
      ? amenities.filter(a => a !== amenity)
      : [...amenities, amenity]
    setAmenities(newAmenities)
    handleFilterUpdate(maxPrice, minRating, propertyTypes, newAmenities)
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
      <h3 className="text-xl font-bold mb-4 flex items-center">
        <FaFilter className="mr-2" />
        Filters
      </h3>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Your budget (per night)</h4>
        <div className="mb-2">
          <input
            type="range"
            min="0"
            max="1000"
            value={maxPrice}
            onChange={(e) => {
              const value = Number(e.target.value)
              setMaxPrice(value)
              handleFilterUpdate(value, minRating, propertyTypes, amenities)
            }}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>$0</span>
            <span className="font-bold">${maxPrice}</span>
            <span>$1000+</span>
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Guest rating</h4>
        <div className="space-y-2">
          {[
            { label: 'Any', value: 0 },
            { label: 'Good 7+', value: 7 },
            { label: 'Very Good 8+', value: 8 },
            { label: 'Wonderful 9+', value: 9 },
          ].map((rating) => (
            <label key={rating.value} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={minRating === rating.value}
                onChange={() => {
                  setMinRating(rating.value)
                  handleFilterUpdate(maxPrice, rating.value, propertyTypes, amenities)
                }}
                className="mr-2"
              />
              <span>{rating.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Property type</h4>
        <div className="space-y-2">
          {['Hotel', 'Apartment', 'Resort', 'Villa'].map((type) => (
            <label key={type} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={propertyTypes.includes(type)}
                onChange={() => handlePropertyTypeChange(type)}
                className="mr-2"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Facilities</h4>
        <div className="space-y-2">
          {['Free WiFi', 'Free Parking', 'Swimming Pool', 'Restaurant', 'Gym'].map((amenity) => (
            <label key={amenity} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={amenities.includes(amenity)}
                onChange={() => handleAmenityChange(amenity)}
                className="mr-2"
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          setMaxPrice(500)
          setMinRating(0)
          setPropertyTypes([])
          setAmenities([])
          handleFilterUpdate(500, 0, [], [])
        }}
        className="w-full py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-colors"
      >
        Reset Filters
      </button>
    </div>
  )
}
