# 🏨 Hotel Booking Application

A modern, full-stack hotel booking application built with React and Express.js. Features a beautiful, responsive UI with real-time search, detailed hotel views, and a seamless booking experience.

![Hotel Booking App](https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=400&fit=crop)

## ✨ Features

- **Hotel Search & Browse**: Search hotels by city with an intuitive search interface
- **Detailed Hotel Views**: View comprehensive hotel information with images, ratings, amenities, and available rooms
- **Room Selection**: Browse different room types with detailed descriptions and pricing
- **Booking System**: Complete booking flow with date selection, guest information, and price calculation
- **Booking Confirmation**: Receive detailed confirmation with booking ID and all reservation details
- **Responsive Design**: Beautiful, modern UI that works seamlessly on desktop, tablet, and mobile
- **Real-time Availability**: Check room availability for selected dates
- **RESTful API**: Clean backend API architecture

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with modern features

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **SQLite** (better-sqlite3) - Embedded database
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
hotel-booking-app/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── database.js        # Database logic and queries
│   ├── package.json       # Backend dependencies
│   └── hotel-booking.db   # SQLite database (auto-generated)
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── HotelCard.jsx
│   │   │   └── RoomCard.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── HotelDetailsPage.jsx
│   │   │   ├── BookingPage.jsx
│   │   │   └── ConfirmationPage.jsx
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   └── package.json       # Frontend dependencies
├── package.json           # Root package.json
└── README.md             # This file
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd hotel-booking-app
```

### Step 2: Install Dependencies
```bash
# Install all dependencies (root, backend, and frontend)
npm run install:all
```

Or install individually:
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 3: Start the Application

#### Option 1: Run Both Servers Separately (Recommended for Development)

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
# Backend will run on http://localhost:3001
```

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
# Frontend will run on http://localhost:3000
```

#### Option 2: Use Separate Scripts
```bash
# In one terminal
npm run dev:backend

# In another terminal
npm run dev:frontend
```

### Step 4: Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## 📊 Database

The application uses SQLite with an embedded database that's automatically created and seeded with sample data on first run.

### Sample Data Includes:
- **6 Hotels** across different cities (New York, Miami, Denver, San Francisco, Boston, Phoenix)
- **14 Rooms** with various types and price ranges
- Hotels with ratings, amenities, and high-quality images
- Rooms with detailed descriptions and amenities

### Database Schema:
- **hotels**: id, name, city, address, description, rating, image, amenities
- **rooms**: id, hotel_id, name, type, description, price, capacity, image, amenities
- **bookings**: id, room_id, guest_name, guest_email, check_in, check_out, guests, total_price, status, created_at

## 🔌 API Endpoints

### Hotels
- `GET /api/hotels` - Get all hotels
- `GET /api/hotels/:id` - Get hotel by ID
- `GET /api/hotels/:id/rooms` - Get rooms for a hotel
- `GET /api/search?city=<city>` - Search hotels by city

### Bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get booking details

### Health Check
- `GET /health` - Server health check

## 🎨 UI Features

### Modern Design Elements
- Gradient backgrounds and overlays
- Smooth animations and transitions
- Card-based layouts with hover effects
- Responsive grid systems
- Custom color scheme with CSS variables
- Beautiful typography with Inter font
- Professional shadows and spacing
- Loading states and error handling

### Pages
1. **Home Page**: Hero section, search bar, hotel grid
2. **Hotel Details**: Large hero image, hotel info, amenities, available rooms
3. **Booking Page**: Guest form, date selection, booking summary sidebar
4. **Confirmation Page**: Success message, detailed booking information, print option

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Uses Vite dev server with HMR
```

### Production Build
```bash
cd frontend
npm run build  # Creates optimized production build
```

## 🌟 Key Features Explained

### Search Functionality
- Search hotels by city name
- Filter by check-in/check-out dates
- Specify number of guests
- Real-time search results

### Booking System
- Date validation (check-out must be after check-in)
- Automatic price calculation based on number of nights
- Guest capacity validation
- Room availability checking
- Immediate booking confirmation

### User Experience
- Intuitive navigation
- Clear call-to-action buttons
- Informative error messages
- Loading states for async operations
- Mobile-responsive design
- Print-friendly confirmation page

## 🚀 Future Enhancements

Potential features to add:
- User authentication and accounts
- Payment gateway integration
- Email notifications
- Review and rating system
- Advanced filtering (price range, amenities, rating)
- Booking management (view, modify, cancel)
- Admin dashboard
- Multi-language support
- Map integration
- Photo galleries
- Wishlist/favorites

## 📝 License

This project is open source and available under the MIT License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Enjoy booking your stay! 🏨✨**
