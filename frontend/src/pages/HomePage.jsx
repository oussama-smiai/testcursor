import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import HotelCard from '../components/HotelCard';
import './HomePage.css';

function HomePage() {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/hotels');
      setHotels(response.data);
      setFilteredHotels(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load hotels. Please try again later.');
      console.error('Error fetching hotels:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (searchParams) => {
    try {
      setLoading(true);
      if (searchParams.city) {
        const response = await axios.get('/api/search', {
          params: searchParams
        });
        setFilteredHotels(response.data);
      } else {
        setFilteredHotels(hotels);
      }
      setError(null);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Error searching hotels:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title fade-in">
            Discover Your Perfect Stay
          </h1>
          <p className="hero-subtitle fade-in">
            Explore thousands of hotels worldwide and book with confidence
          </p>
        </div>
      </section>

      <div className="container">
        <SearchBar onSearch={handleSearch} />

        <section className="hotels-section">
          <div className="section-header">
            <h2 className="section-title">
              {filteredHotels.length > 0 ? 'Available Hotels' : 'No Hotels Found'}
            </h2>
            <p className="section-subtitle">
              {filteredHotels.length} {filteredHotels.length === 1 ? 'hotel' : 'hotels'} available
            </p>
          </div>

          {loading && (
            <div className="loading-container">
              <div className="spinner"></div>
            </div>
          )}

          {error && (
            <div className="error-message">
              <p>{error}</p>
              <button onClick={fetchHotels} className="btn btn-primary">
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="hotels-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredHotels.map(hotel => (
                <HotelCard key={hotel.id} hotel={hotel} />
              ))}
            </div>
          )}
        </section>

        {!loading && !error && filteredHotels.length === 0 && (
          <div className="no-results">
            <h3>No hotels found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
