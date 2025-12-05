import Link from 'next/link'
import Image from 'next/image'
import { FaStar, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import { Property } from '@/lib/types'

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/property/${property.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col md:flex-row">
        <div className="relative w-full md:w-80 h-64 md:h-auto">
          <Image
            src={property.images[0]}
            alt={property.name}
            fill
            className="object-cover"
          />
          <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors">
            <FaHeart className="text-gray-600 hover:text-red-500" />
          </button>
        </div>

        <div className="flex-1 p-6">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold mb-1">{property.name}</h3>
              <div className="flex items-center text-gray-600 text-sm mb-2">
                <FaMapMarkerAlt className="mr-1" />
                <span>{property.location}</span>
              </div>
            </div>
            <div className="flex items-center">
              <div className="bg-primary text-white px-3 py-1 rounded-lg font-bold">
                {property.rating}
              </div>
            </div>
          </div>

          <div className="mb-3">
            <span className="text-sm text-gray-600">{property.reviewScore}</span>
            <span className="text-sm text-gray-500 ml-2">({property.reviews} reviews)</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {property.amenities.slice(0, 3).map((amenity, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>

          <div className="flex justify-between items-end mt-4">
            <div>
              {property.discount && (
                <div className="text-sm text-red-600 font-semibold mb-1">
                  {property.discount}% off
                </div>
              )}
              <div className="text-sm text-gray-500">
                {property.taxes && 'Includes taxes and fees'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">
                ${property.pricePerNight}
              </div>
              <div className="text-sm text-gray-600">per night</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
