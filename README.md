# Booking.com Clone

A modern, full-featured booking platform clone built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- 🏨 Property listings with detailed information
- 🔍 Advanced search functionality
- 📅 Date picker for check-in/check-out selection
- 🎯 Comprehensive filtering system (price, rating, property type, amenities)
- ⭐ Guest reviews and ratings
- 💳 Booking interface with price calculation
- 📱 Fully responsive design
- 🎨 Modern, clean UI inspired by Booking.com

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** React Icons
- **Date Picker:** React DatePicker

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── property/          # Property detail pages
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── SearchSection.tsx  # Search interface
│   ├── PropertyList.tsx   # Property grid
│   ├── PropertyCard.tsx   # Property card component
│   ├── FilterBar.tsx      # Filtering sidebar
│   └── BookingCard.tsx    # Booking interface
├── lib/                   # Utilities and data
│   ├── types.ts           # TypeScript interfaces
│   └── data.ts            # Mock property data
└── public/                # Static assets
```

## Features in Detail

### Search & Filters
- Location search
- Check-in/check-out date selection
- Guest count selector
- Price range filter
- Rating filter
- Property type filter
- Amenities filter

### Property Listings
- Grid layout with responsive design
- Property images
- Ratings and reviews
- Price per night
- Key amenities display
- Favorite/save functionality

### Property Details
- Image gallery
- Complete property information
- Guest reviews with ratings
- Amenities list
- Location information
- Real-time booking availability

### Booking System
- Date selection
- Guest and room selection
- Price breakdown
- Service fee calculation
- Total cost display
- Reservation confirmation

## Customization

### Adding New Properties

Edit `/lib/data.ts` to add new properties to the mock database:

```typescript
{
  id: 'unique-id',
  name: 'Property Name',
  type: 'Hotel',
  location: 'City, State',
  rating: 9.0,
  reviewScore: 'Excellent',
  reviews: 100,
  pricePerNight: 200,
  images: ['url1', 'url2'],
  amenities: ['WiFi', 'Pool'],
  description: 'Description text',
  taxes: true,
  guestReviews: [...]
}
```

### Styling

The project uses Tailwind CSS with custom color scheme:
- Primary: `#003B95` (Booking.com blue)
- Secondary: `#FEBB02` (Yellow accent)

Modify `tailwind.config.js` to customize the theme.

## Future Enhancements

- User authentication
- Backend API integration
- Payment processing
- Map integration
- Multi-language support
- Email notifications
- Admin dashboard
- Real-time availability checking

## License

This is a demo project for educational purposes.
