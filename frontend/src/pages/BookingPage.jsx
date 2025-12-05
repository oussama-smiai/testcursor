import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './BookingPage.css';

function BookingPage() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    guestName: '',
    guestEmail: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    specialRequests: ''
  });

  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(0);

  useEffect(() => {
    fetchRoomDetails();
  }, [roomId]);

  useEffect(() => {
    calculatePrice();
  }, [formData.checkIn, formData.checkOut, room]);

  const fetchRoomDetails = async () => {
    try {
      setLoading(true);
      // Get all hotels and find the one with this room
      const hotelsResponse = await axios.get('/api/hotels');
      let foundHotel = null;
      let foundRoom = null;

      for (const h of hotelsResponse.data) {
        const roomsResponse = await axios.get(`/api/hotels/${h.id}/rooms`);
        foundRoom = roomsResponse.data.find(r => r.id === roomId);
        if (foundRoom) {
          foundHotel = h;
          break;
        }
      }

      if (foundRoom && foundHotel) {
        setRoom(foundRoom);
        setHotel(foundHotel);
      } else {
        setError('Room not found');
      }
    } catch (err) {
      setError('Failed to load room details');
      console.error('Error fetching room details:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculatePrice = () => {
    if (formData.checkIn && formData.checkOut && room) {
      const checkInDate = new Date(formData.checkIn);
      const checkOutDate = new Date(formData.checkOut);
      const nightCount = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
      
      if (nightCount > 0) {
        setNights(nightCount);
        setTotalPrice(nightCount * room.price);
      } else {
        setNights(0);
        setTotalPrice(0);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.guestName || !formData.guestEmail || !formData.checkIn || !formData.checkOut) {
      setError('Please fill in all required fields');
      return;
    }

    if (nights <= 0) {
      setError('Check-out date must be after check-in date');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      const bookingData = {
        roomId: room.id,
        guestName: formData.guestName,
        guestEmail: formData.guestEmail,
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: parseInt(formData.guests)
      };

      const response = await axios.post('/api/bookings', bookingData);
      
      // Navigate to confirmation page
      navigate(`/confirmation/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create booking. Please try again.');
      console.error('Error creating booking:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error && !room) {
    return (
      <div className="container">
        <div className="error-message">
          <p>{error}</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-content">
          <div className="booking-main">
            <h1 className="page-title">Complete Your Booking</h1>

            {error && (
              <div className="error-banner">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form">
              <section className="form-section">
                <h2 className="form-section-title">Guest Information</h2>
                
                <div className="form-group">
                  <label htmlFor="guestName" className="label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="guestName"
                    name="guestName"
                    className="input"
                    value={formData.guestName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="guestEmail" className="label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="guestEmail"
                    name="guestEmail"
                    className="input"
                    value={formData.guestEmail}
                    onChange={handleChange}
                    required
                  />
                </div>
              </section>

              <section className="form-section">
                <h2 className="form-section-title">Stay Details</h2>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="checkIn" className="label">
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      id="checkIn"
                      name="checkIn"
                      className="input"
                      min={today}
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkOut" className="label">
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      id="checkOut"
                      name="checkOut"
                      className="input"
                      min={formData.checkIn || today}
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="guests" className="label">
                    Number of Guests *
                  </label>
                  <input
                    type="number"
                    id="guests"
                    name="guests"
                    className="input"
                    min="1"
                    max={room?.capacity || 10}
                    value={formData.guests}
                    onChange={handleChange}
                    required
                  />
                  <span className="form-hint">Maximum {room?.capacity} guests</span>
                </div>

                <div className="form-group">
                  <label htmlFor="specialRequests" className="label">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    className="input textarea"
                    rows="4"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder="Any special requests or requirements..."
                  />
                </div>
              </section>

              <button
                type="submit"
                className="btn btn-primary btn-large submit-btn"
                disabled={submitting || nights <= 0}
              >
                {submitting ? 'Processing...' : `Confirm Booking - $${totalPrice.toFixed(2)}`}
              </button>
            </form>
          </div>

          <aside className="booking-sidebar">
            <div className="booking-summary card">
              <h2 className="summary-title">Booking Summary</h2>
              
              {hotel && (
                <div className="summary-section">
                  <h3 className="summary-hotel-name">{hotel.name}</h3>
                  <p className="summary-location">📍 {hotel.city}</p>
                </div>
              )}

              {room && (
                <>
                  <div className="room-preview">
                    <img src={room.image} alt={room.name} className="room-preview-image" />
                    <div className="room-preview-info">
                      <h4 className="room-preview-name">{room.name}</h4>
                      <p className="room-preview-type">{room.type}</p>
                    </div>
                  </div>

                  <div className="summary-details">
                    <div className="summary-row">
                      <span>Price per night:</span>
                      <span className="summary-value">${room.price}</span>
                    </div>
                    {nights > 0 && (
                      <>
                        <div className="summary-row">
                          <span>Number of nights:</span>
                          <span className="summary-value">{nights}</span>
                        </div>
                        <div className="summary-row summary-total">
                          <span>Total:</span>
                          <span className="summary-value total-price">${totalPrice.toFixed(2)}</span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="room-amenities-list">
                    <h4 className="amenities-list-title">Included:</h4>
                    {room.amenities?.map((amenity, index) => (
                      <div key={index} className="amenity-list-item">
                        ✓ {amenity}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
