const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Initialize database
db.initialize();

// Routes

// Get all hotels
app.get('/api/hotels', (req, res) => {
  try {
    const hotels = db.getAllHotels();
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get hotel by id
app.get('/api/hotels/:id', (req, res) => {
  try {
    const hotel = db.getHotelById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ error: 'Hotel not found' });
    }
    res.json(hotel);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get rooms for a hotel
app.get('/api/hotels/:id/rooms', (req, res) => {
  try {
    const rooms = db.getRoomsByHotelId(req.params.id);
    res.json(rooms);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search hotels
app.get('/api/search', (req, res) => {
  try {
    const { city, checkIn, checkOut, guests } = req.query;
    const hotels = db.searchHotels(city);
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a booking
app.post('/api/bookings', (req, res) => {
  try {
    const { roomId, guestName, guestEmail, checkIn, checkOut, guests } = req.body;
    
    // Validate required fields
    if (!roomId || !guestName || !guestEmail || !checkIn || !checkOut || !guests) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check room availability
    const room = db.getRoomById(roomId);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }

    if (!db.isRoomAvailable(roomId, checkIn, checkOut)) {
      return res.status(400).json({ error: 'Room not available for selected dates' });
    }

    // Calculate total price
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * room.price;

    // Create booking
    const bookingId = uuidv4();
    const booking = {
      id: bookingId,
      roomId,
      guestName,
      guestEmail,
      checkIn,
      checkOut,
      guests: parseInt(guests),
      totalPrice,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    db.createBooking(booking);
    
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get booking by id
app.get('/api/bookings/:id', (req, res) => {
  try {
    const booking = db.getBookingById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
