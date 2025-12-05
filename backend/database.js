const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'hotel-booking.db'));

// Initialize database schema
function initialize() {
  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS hotels (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT NOT NULL,
      description TEXT,
      rating REAL,
      image TEXT,
      amenities TEXT
    );

    CREATE TABLE IF NOT EXISTS rooms (
      id TEXT PRIMARY KEY,
      hotel_id TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      capacity INTEGER NOT NULL,
      image TEXT,
      amenities TEXT,
      FOREIGN KEY (hotel_id) REFERENCES hotels(id)
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      room_id TEXT NOT NULL,
      guest_name TEXT NOT NULL,
      guest_email TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      guests INTEGER NOT NULL,
      total_price REAL NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (room_id) REFERENCES rooms(id)
    );
  `);

  // Check if we need to seed data
  const hotelCount = db.prepare('SELECT COUNT(*) as count FROM hotels').get();
  if (hotelCount.count === 0) {
    seedDatabase();
  }
}

// Seed database with sample data
function seedDatabase() {
  console.log('Seeding database with sample data...');

  const hotels = [
    {
      id: 'hotel-1',
      name: 'Grand Plaza Hotel',
      city: 'New York',
      address: '123 Broadway, New York, NY 10001',
      description: 'Luxury hotel in the heart of Manhattan with stunning city views and world-class amenities.',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      amenities: JSON.stringify(['WiFi', 'Pool', 'Gym', 'Restaurant', 'Spa', 'Parking', 'Room Service'])
    },
    {
      id: 'hotel-2',
      name: 'Sunset Beach Resort',
      city: 'Miami',
      address: '456 Ocean Drive, Miami Beach, FL 33139',
      description: 'Beachfront paradise with direct ocean access, tropical gardens, and exceptional service.',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      amenities: JSON.stringify(['WiFi', 'Beach Access', 'Pool', 'Restaurant', 'Bar', 'Water Sports', 'Spa'])
    },
    {
      id: 'hotel-3',
      name: 'Mountain View Lodge',
      city: 'Denver',
      address: '789 Mountain Road, Denver, CO 80202',
      description: 'Cozy mountain retreat with breathtaking views, perfect for nature lovers and ski enthusiasts.',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
      amenities: JSON.stringify(['WiFi', 'Fireplace', 'Restaurant', 'Ski Storage', 'Hot Tub', 'Hiking Trails'])
    },
    {
      id: 'hotel-4',
      name: 'Urban Boutique Hotel',
      city: 'San Francisco',
      address: '321 Market Street, San Francisco, CA 94102',
      description: 'Modern boutique hotel with contemporary design, rooftop bar, and prime location.',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      amenities: JSON.stringify(['WiFi', 'Rooftop Bar', 'Gym', 'Business Center', 'Concierge', 'Pet Friendly'])
    },
    {
      id: 'hotel-5',
      name: 'Historic Royal Inn',
      city: 'Boston',
      address: '567 Commonwealth Ave, Boston, MA 02215',
      description: 'Classic elegance meets modern comfort in this historic property near Boston Common.',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      amenities: JSON.stringify(['WiFi', 'Restaurant', 'Bar', 'Valet Parking', 'Afternoon Tea', 'Library'])
    },
    {
      id: 'hotel-6',
      name: 'Desert Oasis Resort',
      city: 'Phoenix',
      address: '890 Desert Road, Phoenix, AZ 85001',
      description: 'Luxury desert resort with stunning architecture, championship golf, and rejuvenating spa.',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      amenities: JSON.stringify(['WiFi', 'Golf Course', 'Spa', 'Multiple Pools', 'Tennis', 'Fine Dining'])
    }
  ];

  const insertHotel = db.prepare(`
    INSERT INTO hotels (id, name, city, address, description, rating, image, amenities)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  hotels.forEach(hotel => {
    insertHotel.run(
      hotel.id,
      hotel.name,
      hotel.city,
      hotel.address,
      hotel.description,
      hotel.rating,
      hotel.image,
      hotel.amenities
    );
  });

  const rooms = [
    // Grand Plaza Hotel rooms
    { id: 'room-1', hotel_id: 'hotel-1', name: 'Deluxe King Room', type: 'King', description: 'Spacious room with king bed and city views', price: 299, capacity: 2, image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800', amenities: JSON.stringify(['King Bed', 'City View', 'Mini Bar', 'Work Desk']) },
    { id: 'room-2', hotel_id: 'hotel-1', name: 'Executive Suite', type: 'Suite', description: 'Luxurious suite with separate living area', price: 499, capacity: 4, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800', amenities: JSON.stringify(['King Bed', 'Living Room', 'Kitchen', 'Balcony']) },
    { id: 'room-3', hotel_id: 'hotel-1', name: 'Standard Double', type: 'Double', description: 'Comfortable room with two double beds', price: 249, capacity: 4, image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800', amenities: JSON.stringify(['Two Double Beds', 'Work Desk', 'Coffee Maker']) },
    
    // Sunset Beach Resort rooms
    { id: 'room-4', hotel_id: 'hotel-2', name: 'Ocean View Room', type: 'King', description: 'Beautiful ocean views with private balcony', price: 399, capacity: 2, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800', amenities: JSON.stringify(['King Bed', 'Ocean View', 'Balcony', 'Mini Fridge']) },
    { id: 'room-5', hotel_id: 'hotel-2', name: 'Beachfront Bungalow', type: 'Suite', description: 'Private bungalow steps from the beach', price: 699, capacity: 4, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800', amenities: JSON.stringify(['King Bed', 'Private Patio', 'Outdoor Shower', 'Beach Access']) },
    { id: 'room-6', hotel_id: 'hotel-2', name: 'Garden View Double', type: 'Double', description: 'Tropical garden views with two beds', price: 299, capacity: 4, image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800', amenities: JSON.stringify(['Two Double Beds', 'Garden View', 'Mini Bar']) },
    
    // Mountain View Lodge rooms
    { id: 'room-7', hotel_id: 'hotel-3', name: 'Mountain View King', type: 'King', description: 'Cozy room with stunning mountain vistas', price: 279, capacity: 2, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800', amenities: JSON.stringify(['King Bed', 'Mountain View', 'Fireplace', 'Heated Floors']) },
    { id: 'room-8', hotel_id: 'hotel-3', name: 'Alpine Suite', type: 'Suite', description: 'Spacious suite with fireplace and mountain views', price: 449, capacity: 4, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800', amenities: JSON.stringify(['King Bed', 'Living Area', 'Fireplace', 'Mountain View', 'Kitchenette']) },
    
    // Urban Boutique Hotel rooms
    { id: 'room-9', hotel_id: 'hotel-4', name: 'Modern King Room', type: 'King', description: 'Contemporary design with smart home features', price: 329, capacity: 2, image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800', amenities: JSON.stringify(['King Bed', 'Smart TV', 'Work Station', 'Rain Shower']) },
    { id: 'room-10', hotel_id: 'hotel-4', name: 'Penthouse Suite', type: 'Suite', description: 'Luxury penthouse with panoramic city views', price: 799, capacity: 4, image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800', amenities: JSON.stringify(['King Bed', 'Panoramic Views', 'Full Kitchen', 'Private Terrace']) },
    
    // Historic Royal Inn rooms
    { id: 'room-11', hotel_id: 'hotel-5', name: 'Classic King', type: 'King', description: 'Elegant room with period furnishings', price: 269, capacity: 2, image: 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800', amenities: JSON.stringify(['King Bed', 'Antique Furniture', 'High Ceilings', 'Marble Bathroom']) },
    { id: 'room-12', hotel_id: 'hotel-5', name: 'Royal Suite', type: 'Suite', description: 'Grand suite with historic charm', price: 549, capacity: 4, image: 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=800', amenities: JSON.stringify(['King Bed', 'Sitting Room', 'Period Decor', 'Luxury Bathroom']) },
    
    // Desert Oasis Resort rooms
    { id: 'room-13', hotel_id: 'hotel-6', name: 'Desert View King', type: 'King', description: 'Southwestern style with desert views', price: 349, capacity: 2, image: 'https://images.unsplash.com/photo-1559599238-2f06ba0c31e3?w=800', amenities: JSON.stringify(['King Bed', 'Desert View', 'Private Patio', 'Coffee Maker']) },
    { id: 'room-14', hotel_id: 'hotel-6', name: 'Villa with Pool', type: 'Suite', description: 'Private villa with plunge pool', price: 899, capacity: 6, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', amenities: JSON.stringify(['King Bed', 'Plunge Pool', 'Full Kitchen', 'Outdoor Living', 'Garden']) }
  ];

  const insertRoom = db.prepare(`
    INSERT INTO rooms (id, hotel_id, name, type, description, price, capacity, image, amenities)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  rooms.forEach(room => {
    insertRoom.run(
      room.id,
      room.hotel_id,
      room.name,
      room.type,
      room.description,
      room.price,
      room.capacity,
      room.image,
      room.amenities
    );
  });

  console.log('Database seeded successfully!');
}

// Database query functions
function getAllHotels() {
  const stmt = db.prepare('SELECT * FROM hotels');
  const hotels = stmt.all();
  return hotels.map(hotel => ({
    ...hotel,
    amenities: JSON.parse(hotel.amenities)
  }));
}

function getHotelById(id) {
  const stmt = db.prepare('SELECT * FROM hotels WHERE id = ?');
  const hotel = stmt.get(id);
  if (hotel) {
    hotel.amenities = JSON.parse(hotel.amenities);
  }
  return hotel;
}

function getRoomsByHotelId(hotelId) {
  const stmt = db.prepare('SELECT * FROM rooms WHERE hotel_id = ?');
  const rooms = stmt.all(hotelId);
  return rooms.map(room => ({
    ...room,
    amenities: JSON.parse(room.amenities)
  }));
}

function getRoomById(id) {
  const stmt = db.prepare('SELECT * FROM rooms WHERE id = ?');
  return stmt.get(id);
}

function searchHotels(city) {
  if (city) {
    const stmt = db.prepare('SELECT * FROM hotels WHERE LOWER(city) LIKE LOWER(?)');
    const hotels = stmt.all(`%${city}%`);
    return hotels.map(hotel => ({
      ...hotel,
      amenities: JSON.parse(hotel.amenities)
    }));
  }
  return getAllHotels();
}

function isRoomAvailable(roomId, checkIn, checkOut) {
  const stmt = db.prepare(`
    SELECT COUNT(*) as count FROM bookings 
    WHERE room_id = ? 
    AND status != 'cancelled'
    AND (
      (check_in <= ? AND check_out > ?) OR
      (check_in < ? AND check_out >= ?) OR
      (check_in >= ? AND check_out <= ?)
    )
  `);
  const result = stmt.get(roomId, checkIn, checkIn, checkOut, checkOut, checkIn, checkOut);
  return result.count === 0;
}

function createBooking(booking) {
  const stmt = db.prepare(`
    INSERT INTO bookings (id, room_id, guest_name, guest_email, check_in, check_out, guests, total_price, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  return stmt.run(
    booking.id,
    booking.roomId,
    booking.guestName,
    booking.guestEmail,
    booking.checkIn,
    booking.checkOut,
    booking.guests,
    booking.totalPrice,
    booking.status,
    booking.createdAt
  );
}

function getBookingById(id) {
  const stmt = db.prepare(`
    SELECT b.*, r.name as room_name, r.type as room_type, h.name as hotel_name, h.address as hotel_address
    FROM bookings b
    JOIN rooms r ON b.room_id = r.id
    JOIN hotels h ON r.hotel_id = h.id
    WHERE b.id = ?
  `);
  return stmt.get(id);
}

module.exports = {
  initialize,
  getAllHotels,
  getHotelById,
  getRoomsByHotelId,
  getRoomById,
  searchHotels,
  isRoomAvailable,
  createBooking,
  getBookingById
};
