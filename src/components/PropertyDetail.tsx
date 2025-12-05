import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, Coffee, XCircle, ChevronLeft, ChevronRight, Wifi, Utensils, Car, Dumbbell, Waves, Sparkles } from 'lucide-react';
import { properties } from '../data/properties';

export default function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const property = properties.find(p => p.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-xl">Property not found</p>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">
          Back to search
        </Link>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const getAmenityIcon = (amenity: string) => {
    const lower = amenity.toLowerCase();
    if (lower.includes('wifi')) return <Wifi size={18} />;
    if (lower.includes('restaurant') || lower.includes('breakfast')) return <Utensils size={18} />;
    if (lower.includes('parking')) return <Car size={18} />;
    if (lower.includes('fitness') || lower.includes('gym')) return <Dumbbell size={18} />;
    if (lower.includes('pool') || lower.includes('beach')) return <Waves size={18} />;
    if (lower.includes('spa')) return <Sparkles size={18} />;
    return <Star size={18} />;
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, nights);
  };

  const totalPrice = property.price * calculateNights();

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Booking confirmed!\nProperty: ${property.name}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nGuests: ${guests}\nTotal: $${totalPrice}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Link to="/" className="text-primary hover:underline text-sm">
            ← Back to search results
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold mb-2">{property.name}</h1>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin size={18} />
                  <span>{property.location}</span>
                </div>
                <span className="capitalize">{property.type}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg">
              <span className="font-bold text-2xl">{property.rating}</span>
              <div>
                <Star size={18} fill="currentColor" />
                <div className="text-xs">Excellent</div>
              </div>
            </div>
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-3">
            {property.freeBreakfast && (
              <span className="flex items-center gap-1 text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full">
                <Coffee size={16} />
                Free breakfast included
              </span>
            )}
            {property.freeCancellation && (
              <span className="flex items-center gap-1 text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                <XCircle size={16} />
                Free cancellation
              </span>
            )}
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mb-8 relative rounded-xl overflow-hidden">
          <img
            src={property.images[currentImageIndex]}
            alt={property.name}
            className="w-full h-96 object-cover"
          />
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
          >
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full ${
                  index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">About this property</h2>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
              <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
                <span>{property.reviewCount.toLocaleString()} reviews</span>
                <span>•</span>
                <span>{property.city}, {property.country}</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="text-primary">{getAmenityIcon(amenity)}</div>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Guest reviews</h2>
              <div className="flex items-center gap-6 mb-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">{property.rating}</div>
                  <div className="text-sm text-gray-600">Excellent</div>
                </div>
                <div className="flex-1">
                  <div className="space-y-2">
                    {['Cleanliness', 'Comfort', 'Location', 'Service'].map((category, index) => (
                      <div key={category} className="flex items-center gap-3">
                        <span className="text-sm w-24">{category}</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{ width: `${(property.rating - 0.2 * index) * 10}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold w-8">
                          {(property.rating - 0.2 * index).toFixed(1)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm">
                Based on {property.reviewCount.toLocaleString()} verified guest reviews
              </p>
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-4">
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold">${property.price}</span>
                  <span className="text-gray-600">per night</span>
                </div>
                <p className="text-sm text-gray-500">+ taxes and fees</p>
              </div>

              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Check-in date
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Check-out date
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                {checkIn && checkOut && (
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{calculateNights()} nights</span>
                      <span>${property.price} × {calculateNights()}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>${totalPrice}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition"
                >
                  Reserve
                </button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                You won't be charged yet
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
