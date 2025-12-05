'use client'

import { useParams } from 'next/navigation'
import Image from 'next/image'
import { FaStar, FaMapMarkerAlt, FaWifi, FaParking, FaSwimmingPool, FaDumbbell, FaUtensils, FaSnowflake } from 'react-icons/fa'
import { getPropertyById } from '@/lib/data'
import BookingCard from '@/components/BookingCard'

export default function PropertyPage() {
  const params = useParams()
  const property = getPropertyById(params.id as string)

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Property not found</h1>
      </div>
    )
  }

  const amenityIcons: { [key: string]: any } = {
    'Free WiFi': FaWifi,
    'Free Parking': FaParking,
    'Swimming Pool': FaSwimmingPool,
    'Gym': FaDumbbell,
    'Restaurant': FaUtensils,
    'Air Conditioning': FaSnowflake,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Property Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-8 rounded-lg overflow-hidden">
          <div className="lg:col-span-2 lg:row-span-2">
            <div className="relative h-64 md:h-full w-full">
              <Image
                src={property.images[0]}
                alt={property.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          {property.images.slice(1, 5).map((image, index) => (
            <div key={index} className="relative h-64">
              <Image
                src={image}
                alt={`${property.name} ${index + 2}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h1 className="text-3xl font-bold mb-2">{property.name}</h1>
              <div className="flex items-center text-gray-600 mb-4">
                <FaMapMarkerAlt className="mr-2" />
                <span>{property.location}</span>
              </div>
              <div className="flex items-center mb-4">
                <div className="bg-primary text-white px-3 py-1 rounded-lg font-bold mr-2">
                  {property.rating}
                </div>
                <div>
                  <div className="font-semibold">{property.reviewScore}</div>
                  <div className="text-sm text-gray-600">{property.reviews} reviews</div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">About this property</h2>
              <p className="text-gray-700 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4">Popular amenities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => {
                  const Icon = amenityIcons[amenity] || FaStar
                  return (
                    <div key={index} className="flex items-center text-gray-700">
                      <Icon className="mr-3 text-primary" />
                      <span>{amenity}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Guest reviews</h2>
              <div className="space-y-4">
                {property.guestReviews.map((review, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center mb-2">
                      <div className="bg-primary text-white px-2 py-1 rounded text-sm font-bold mr-2">
                        {review.rating}
                      </div>
                      <div className="font-semibold">{review.author}</div>
                      <div className="text-gray-500 text-sm ml-auto">{review.date}</div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <BookingCard property={property} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
