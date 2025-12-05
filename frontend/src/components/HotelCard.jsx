import { Link } from 'react-router-dom';
import './HotelCard.css';

function HotelCard({ hotel }) {
  return (
    <Link to={`/hotel/${hotel.id}`} className="hotel-card card">
      <div className="hotel-image-container">
        <img src={hotel.image} alt={hotel.name} className="hotel-image" />
        <div className="hotel-rating">
          ⭐ {hotel.rating}
        </div>
      </div>
      
      <div className="hotel-content">
        <h3 className="hotel-name">{hotel.name}</h3>
        <p className="hotel-location">📍 {hotel.city}</p>
        <p className="hotel-description">{hotel.description}</p>
        
        <div className="hotel-amenities">
          {hotel.amenities?.slice(0, 3).map((amenity, index) => (
            <span key={index} className="badge">
              {amenity}
            </span>
          ))}
          {hotel.amenities?.length > 3 && (
            <span className="badge">+{hotel.amenities.length - 3} more</span>
          )}
        </div>
        
        <button className="btn btn-primary hotel-view-btn">
          View Details →
        </button>
      </div>
    </Link>
  );
}

export default HotelCard;
