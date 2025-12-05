import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './ConfirmationPage.css';

function ConfirmationPage() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookingDetails();
  }, [bookingId]);

  const fetchBookingDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/bookings/${bookingId}`);
      setBooking(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load booking details');
      console.error('Error fetching booking:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const calculateNights = (checkIn, checkOut) => {
    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    return nights;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="container">
        <div className="error-message">
          <p>{error || 'Booking not found'}</p>
          <Link to="/" className="btn btn-primary">
            Back to Hotels
          </Link>
        </div>
      </div>
    );
  }

  const nights = calculateNights(booking.check_in, booking.check_out);

  return (
    <div className="confirmation-page">
      <div className="container">
        <div className="confirmation-content">
          <div className="success-header">
            <div className="success-icon">✓</div>
            <h1 className="success-title">Booking Confirmed!</h1>
            <p className="success-subtitle">
              Thank you for your reservation. A confirmation email has been sent to {booking.guest_email}
            </p>
          </div>

          <div className="confirmation-card card">
            <div className="confirmation-header">
              <h2 className="confirmation-title">Booking Details</h2>
              <div className="booking-id">
                Booking ID: <span className="booking-id-value">{booking.id}</span>
              </div>
            </div>

            <div className="confirmation-sections">
              <section className="confirmation-section">
                <h3 className="section-heading">Hotel Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Hotel:</span>
                    <span className="info-value">{booking.hotel_name}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Address:</span>
                    <span className="info-value">{booking.hotel_address}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Room Type:</span>
                    <span className="info-value">{booking.room_name} - {booking.room_type}</span>
                  </div>
                </div>
              </section>

              <section className="confirmation-section">
                <h3 className="section-heading">Guest Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Name:</span>
                    <span className="info-value">{booking.guest_name}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Email:</span>
                    <span className="info-value">{booking.guest_email}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Number of Guests:</span>
                    <span className="info-value">{booking.guests}</span>
                  </div>
                </div>
              </section>

              <section className="confirmation-section">
                <h3 className="section-heading">Stay Details</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Check-in:</span>
                    <span className="info-value">{formatDate(booking.check_in)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Check-out:</span>
                    <span className="info-value">{formatDate(booking.check_out)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Duration:</span>
                    <span className="info-value">{nights} {nights === 1 ? 'night' : 'nights'}</span>
                  </div>
                </div>
              </section>

              <section className="confirmation-section total-section">
                <div className="total-price-row">
                  <span className="total-label">Total Amount:</span>
                  <span className="total-amount">${booking.total_price.toFixed(2)}</span>
                </div>
                <div className="payment-status">
                  <span className={`status-badge status-${booking.status}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
              </section>
            </div>

            <div className="confirmation-actions">
              <button onClick={() => window.print()} className="btn btn-secondary">
                📄 Print Confirmation
              </button>
              <Link to="/" className="btn btn-primary">
                🏨 Browse More Hotels
              </Link>
            </div>
          </div>

          <div className="confirmation-notes">
            <h3 className="notes-title">Important Information</h3>
            <ul className="notes-list">
              <li>Please bring a valid ID and credit card at check-in</li>
              <li>Check-in time is typically 3:00 PM, check-out is 11:00 AM</li>
              <li>For any changes or cancellations, please contact the hotel directly</li>
              <li>Keep this confirmation for your records</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationPage;
