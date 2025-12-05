import { Link } from 'react-router-dom';
import { Star, MapPin, Coffee, XCircle } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link to={`/property/${property.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-72 h-64 md:h-auto flex-shrink-0">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-6 flex flex-col">
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-xl font-bold text-gray-900 hover:text-primary">
                  {property.name}
                </h3>
                <div className="flex items-center gap-1 text-gray-600 mt-1">
                  <MapPin size={16} />
                  <span className="text-sm">{property.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-primary text-white px-3 py-1 rounded-lg">
                <span className="font-bold text-lg">{property.rating}</span>
                <Star size={16} fill="currentColor" />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              {property.freeBreakfast && (
                <span className="flex items-center gap-1 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  <Coffee size={14} />
                  Free breakfast
                </span>
              )}
              {property.freeCancellation && (
                <span className="flex items-center gap-1 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  <XCircle size={14} />
                  Free cancellation
                </span>
              )}
              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded capitalize">
                {property.type}
              </span>
            </div>

            <p className="text-gray-600 text-sm mt-3 line-clamp-2">
              {property.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-3">
              {property.amenities.slice(0, 4).map((amenity, index) => (
                <span key={index} className="text-xs text-gray-500">
                  • {amenity}
                </span>
              ))}
              {property.amenities.length > 4 && (
                <span className="text-xs text-primary font-semibold">
                  +{property.amenities.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-end justify-between mt-4 pt-4 border-t">
            <div className="text-sm text-gray-600">
              <span className="block">{property.reviewCount.toLocaleString()} reviews</span>
              <span className="text-xs">Excellent location</span>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">1 night, 2 adults</div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-gray-900">
                  ${property.price}
                </span>
              </div>
              <div className="text-xs text-gray-500">+taxes and fees</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
