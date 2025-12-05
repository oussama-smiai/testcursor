import { Link } from 'react-router-dom';
import './RoomCard.css';

function RoomCard({ room, hotelId }) {
  return (
    <div className="room-card card">
      <div className="room-image-container">
        <img src={room.image} alt={room.name} className="room-image" />
        <div className="room-type-badge">{room.type}</div>
      </div>
      
      <div className="room-content">
        <h3 className="room-name">{room.name}</h3>
        <p className="room-description">{room.description}</p>
        
        <div className="room-details">
          <div className="room-detail">
            <span className="room-detail-icon">👥</span>
            <span>Up to {room.capacity} guests</span>
          </div>
        </div>
        
        <div className="room-amenities">
          {room.amenities?.map((amenity, index) => (
            <span key={index} className="badge">
              {amenity}
            </span>
          ))}
        </div>
        
        <div className="room-footer">
          <div className="room-price">
            <span className="price-label">From</span>
            <span className="price-amount">${room.price}</span>
            <span className="price-period">/night</span>
          </div>
          <Link to={`/booking/${room.id}`} className="btn btn-primary">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RoomCard;
