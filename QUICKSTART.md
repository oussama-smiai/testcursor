# 🚀 Quick Start Guide

Get the hotel booking application running in 3 simple steps!

## Prerequisites
Make sure you have Node.js installed (v16 or higher). Check with:
```bash
node --version
```

## Steps to Run

### 1️⃣ Install Dependencies
```bash
# From the root directory
npm run install:all
```

### 2️⃣ Start the Backend Server
Open a terminal and run:
```bash
cd backend
npm run dev
```
✅ Backend server will start on `http://localhost:3001`

### 3️⃣ Start the Frontend Server
Open a **new terminal** and run:
```bash
cd frontend
npm run dev
```
✅ Frontend will start on `http://localhost:3000`

### 4️⃣ Open Your Browser
Navigate to:
```
http://localhost:3000
```

## 🎉 You're Ready!

The application will automatically:
- Create an SQLite database
- Seed it with 6 hotels and 14 rooms
- Be ready to accept bookings

## 📱 Test the Application

1. **Browse Hotels**: See 6 sample hotels on the home page
2. **Search**: Try searching for "New York", "Miami", or "Denver"
3. **View Details**: Click on any hotel to see rooms and amenities
4. **Book a Room**: Select a room and fill in the booking form
5. **Confirmation**: View your booking confirmation with all details

## 🛑 Stopping the Servers

Press `Ctrl+C` in each terminal to stop the servers.

## ⚠️ Troubleshooting

**Port Already in Use?**
- Make sure ports 3000 and 3001 are not being used by other applications
- Change ports in `frontend/vite.config.js` (frontend) or `backend/server.js` (backend)

**Installation Issues?**
```bash
# Clear npm cache and try again
npm cache clean --force
npm run install:all
```

**Database Issues?**
```bash
# Delete the database and restart backend (it will recreate)
rm backend/hotel-booking.db
cd backend && npm run dev
```

## 📚 Next Steps
- Check out the full [README.md](README.md) for detailed documentation
- Explore the API endpoints
- Customize the sample data in `backend/database.js`

Happy booking! 🏨✨
