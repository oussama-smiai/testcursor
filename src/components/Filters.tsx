import { SearchFilters } from '../types';

interface FiltersProps {
  filters: SearchFilters;
  onFilterChange: (filters: Partial<SearchFilters>) => void;
}

export default function Filters({ filters, onFilterChange }: FiltersProps) {
  const propertyTypes = [
    { value: 'hotel', label: 'Hotels' },
    { value: 'apartment', label: 'Apartments' },
    { value: 'resort', label: 'Resorts' },
    { value: 'villa', label: 'Villas' },
    { value: 'hostel', label: 'Hostels' },
  ];

  const amenitiesList = [
    'Free WiFi',
    'Swimming Pool',
    'Parking',
    'Restaurant',
    'Fitness Center',
    'Spa',
    'Beach Access',
  ];

  const togglePropertyType = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter(t => t !== type)
      : [...filters.propertyTypes, type];
    onFilterChange({ propertyTypes: newTypes });
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    onFilterChange({ amenities: newAmenities });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
      <h3 className="text-xl font-bold mb-6">Filter by:</h3>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Your budget (per night)</h4>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="1000"
            step="50"
            value={filters.priceRange[1]}
            onChange={(e) => onFilterChange({ priceRange: [0, parseInt(e.target.value)] })}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}+</span>
          </div>
        </div>
      </div>

      {/* Property Type */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Property type</h4>
        <div className="space-y-2">
          {propertyTypes.map((type) => (
            <label key={type.value} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.propertyTypes.includes(type.value)}
                onChange={() => togglePropertyType(type.value)}
                className="w-4 h-4 text-primary rounded focus:ring-primary"
              />
              <span className="text-sm">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Guest rating</h4>
        <div className="space-y-2">
          {[9, 8, 7, 6].map((rating) => (
            <label key={rating} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === rating}
                onChange={() => onFilterChange({ minRating: rating })}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <span className="text-sm">{rating}+ Excellent</span>
            </label>
          ))}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="rating"
              checked={filters.minRating === 0}
              onChange={() => onFilterChange({ minRating: 0 })}
              className="w-4 h-4 text-primary focus:ring-primary"
            />
            <span className="text-sm">Any</span>
          </label>
        </div>
      </div>

      {/* Amenities */}
      <div className="mb-6">
        <h4 className="font-semibold mb-3">Facilities</h4>
        <div className="space-y-2">
          {amenitiesList.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="w-4 h-4 text-primary rounded focus:ring-primary"
              />
              <span className="text-sm">{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
