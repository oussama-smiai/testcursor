import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import PropertyList from './components/PropertyList';
import PropertyDetail from './components/PropertyDetail';
import { properties } from './data/properties';
import { SearchFilters } from './types';

function App() {
  const [filters, setFilters] = useState<SearchFilters>({
    location: '',
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    rooms: 1,
    priceRange: [0, 1000],
    propertyTypes: [],
    amenities: [],
    minRating: 0,
  });

  const [searchActive, setSearchActive] = useState(false);

  const filteredProperties = properties.filter((property) => {
    // Location filter
    if (filters.location && !property.city.toLowerCase().includes(filters.location.toLowerCase()) && 
        !property.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }

    // Price filter
    if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
      return false;
    }

    // Property type filter
    if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.type)) {
      return false;
    }

    // Amenities filter
    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity =>
        property.amenities.some(propAmenity => propAmenity.toLowerCase().includes(amenity.toLowerCase()))
      );
      if (!hasAllAmenities) return false;
    }

    // Rating filter
    if (property.rating < filters.minRating) {
      return false;
    }

    return true;
  });

  const handleSearch = (searchFilters: Partial<SearchFilters>) => {
    setFilters({ ...filters, ...searchFilters });
    setSearchActive(true);
  };

  const handleFilterChange = (newFilters: Partial<SearchFilters>) => {
    setFilters({ ...filters, ...newFilters });
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
                  <SearchBar onSearch={handleSearch} initialFilters={filters} />
                </div>
                {searchActive ? (
                  <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="flex gap-6">
                      <aside className="w-64 flex-shrink-0">
                        <Filters filters={filters} onFilterChange={handleFilterChange} />
                      </aside>
                      <main className="flex-1">
                        <PropertyList properties={filteredProperties} />
                      </main>
                    </div>
                  </div>
                ) : (
                  <div className="max-w-7xl mx-auto px-4 py-12">
                    <h2 className="text-3xl font-bold mb-6">Featured Properties</h2>
                    <PropertyList properties={properties.filter(p => p.featured)} />
                    <h2 className="text-3xl font-bold mb-6 mt-12">All Properties</h2>
                    <PropertyList properties={properties} />
                  </div>
                )}
              </>
            }
          />
          <Route path="/property/:id" element={<PropertyDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
