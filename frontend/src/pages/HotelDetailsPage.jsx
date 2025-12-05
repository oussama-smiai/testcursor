import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import RoomCard from '../components/RoomCard';
import './HotelDetailsPage.css';

function HotelDetailsPage() {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHotelDetails();
  }, [id]);

  const fetchHotelDetails = async () => {
    try {
      setLoading(true);
      const [hotelResponse, roomsResponse] = await Promise.all([
        axios.get(`/api/hotels/${id}`),
        axios.get(`/api/hotels/${id}/rooms`)
      ]);
      setHotel(hotelResponse.data);
      setRooms(roomsResponse.data);
      setError(null);
    } catch (err) {
      setError('Failed to load hotel details. Please try again later.');
      console.error('Error fetching hotel details:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="container">
        <div className="error-message">
          <p>{error || 'Hotel not found'}</p>
          <Link to="/" className="btn btn-primary">
            Back to Hotels
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="hotel-details-page">
      <div className="hotel-header">
        <img src={hotel.image} alt={hotel.name} className="hotel-header-image" />
        <div className="hotel-header-overlay">
          <div className="container">
            <Link to="/" className="back-link">
              ← Back to Hotels
            </Link>
            <h1 className="hotel-header-title">{hotel.name}</h1>
            <div className="hotel-header-info">
              <span className="hotel-header-rating">⭐ {hotel.rating}</span>
              <span className="hotel-header-location">📍 {hotel.address}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="hotel-details-content">
          <section className="hotel-about">
            <h2 className="section-title">About This Hotel</h2>
            <p className="hotel-description-full">{hotel.description}</p>
            
            <div className="hotel-amenities-section">
              <h3 className="amenities-title">Amenities & Services</h3>
              <div className="amenities-grid">
                {hotel.amenities?.map((amenity, index) => (
                  <div key={index} className="amenity-item">
                    <span className="amenity-icon">✓</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="rooms-section">
            <h2 className="section-title">Available Rooms</h2>
            {rooms.length > 0 ? (
              <div className="rooms-grid grid grid-cols-1 lg:grid-cols-2">
                {rooms.map(room => (
                  <RoomCard key={room.id} room={room} hotelId={hotel.id} />
                ))}
              </div>
            ) : (
              <div className="no-rooms">
                <p>No rooms available at the moment.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default HotelDetailsPage;
