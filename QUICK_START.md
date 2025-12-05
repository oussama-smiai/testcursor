# Quick Start Guide - Booking.com Clone

## 🚀 Get Started in 30 Seconds

### 1. Run the Development Server
```bash
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

### 2. What You'll See

#### Home Page (/)
- **Search Bar**: Enter destination, check-in/out dates, and guest count
- **Property Grid**: Browse 8 featured properties with images, ratings, and prices
- **Filter Sidebar**: 
  - Price range slider (up to $1000+)
  - Guest rating filter (7+, 8+, 9+)
  - Property type checkboxes (Hotel, Apartment, Resort, Villa)
  - Amenities filter (WiFi, Parking, Pool, etc.)
- **Sorting**: Sort by Recommended, Price (Low/High), or Guest Rating

#### Property Detail Page (/property/[id])
- **Image Gallery**: 5+ high-quality property images
- **Property Info**: Name, location, rating, and reviews
- **Description**: Detailed information about the property
- **Amenities**: Full list with icons
- **Guest Reviews**: Real reviews with ratings and dates
- **Booking Card**: 
  - Select check-in/out dates
  - Choose number of guests and rooms
  - See price breakdown
  - Reserve button (shows confirmation alert)

## 🎨 Key Features

### ✅ Fully Functional
- Real-time filtering and sorting
- Date picker with validation
- Dynamic price calculations
- Responsive design (mobile, tablet, desktop)

### ✅ Modern UI
- Booking.com color scheme (Blue #003B95)
- Clean, professional design
- Smooth hover effects and transitions
- Modern card-based layout

### ✅ Sample Data
- 8 diverse properties (Hotels, Apartments, Resorts, Villas)
- Locations across USA (Miami, NYC, Aspen, Malibu, etc.)
- Realistic pricing ($159 - $425/night)
- Guest reviews and ratings

## 📱 Test These Features

1. **Search**: Try different date ranges and guest counts
2. **Filter by Price**: Drag the slider to filter properties
3. **Filter by Rating**: Select "Wonderful 9+" to see top-rated properties
4. **Sort**: Try "Price (Low to High)" to find budget options
5. **View Details**: Click any property card
6. **Make a Booking**: 
   - Select dates on property detail page
   - Choose 2 guests, 1 room
   - Click "Reserve" to see booking confirmation

## 🛠️ Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📂 Project Structure

```
booking-clone/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout with Header
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   └── property/[id]/     # Dynamic property pages
├── components/            # React components
│   ├── Header.tsx         # Top navigation
│   ├── SearchSection.tsx  # Search interface
│   ├── PropertyList.tsx   # Property grid with filters
│   ├── PropertyCard.tsx   # Individual property card
│   ├── FilterBar.tsx      # Filter sidebar
│   └── BookingCard.tsx    # Booking interface
├── lib/                   # Data and types
│   ├── types.ts          # TypeScript interfaces
│   └── data.ts           # Mock property data
└── [config files]        # Next.js, TypeScript, Tailwind configs
```

## 🎯 Next Steps for Customization

### Add Your Own Properties
Edit `lib/data.ts`:
```typescript
{
  id: '9',
  name: 'Your Property Name',
  type: 'Hotel', // or 'Apartment', 'Resort', 'Villa'
  location: 'City, State',
  rating: 9.0,
  reviewScore: 'Excellent',
  reviews: 100,
  pricePerNight: 200,
  images: ['https://...'], // Use Unsplash URLs
  amenities: ['Free WiFi', 'Pool', 'Parking'],
  description: 'Your description here...',
  taxes: true,
  guestReviews: [
    {
      author: 'Guest Name',
      rating: 9.0,
      date: 'December 2024',
      comment: 'Great stay!'
    }
  ]
}
```

### Customize Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#YOUR_COLOR',
    dark: '#YOUR_DARK_COLOR',
    light: '#YOUR_LIGHT_COLOR',
  },
}
```

### Add Backend Integration
1. Replace mock data in `lib/data.ts` with API calls
2. Add database (MongoDB, PostgreSQL, etc.)
3. Implement authentication (NextAuth.js)
4. Add payment processing (Stripe)

## 🌟 Features Included

- ✅ Responsive design (mobile-first)
- ✅ TypeScript for type safety
- ✅ Modern React hooks
- ✅ Next.js 14 App Router
- ✅ Tailwind CSS for styling
- ✅ React DatePicker integration
- ✅ Icon library (React Icons)
- ✅ Image optimization (Next.js Image)
- ✅ Clean, semantic HTML
- ✅ Accessible UI components
- ✅ SEO-friendly structure

## 📸 Screenshot Locations

Try these properties for the best visuals:
1. **Luxury Ocean View Resort** - Beautiful Miami beachfront
2. **Cozy Mountain Cabin** - Stunning Aspen mountain views
3. **Desert Oasis Resort** - Scenic Scottsdale desert landscape
4. **Lakeside Retreat Villa** - Spectacular Lake Tahoe property

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
# Use a different port
PORT=3001 npm run dev
```

### Build errors?
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Types not working?
```bash
# Ensure TypeScript is properly installed
npm install --save-dev typescript @types/react @types/node
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript](https://www.typescriptlang.org/docs)

---

**Enjoy your booking.com clone! 🎉**
