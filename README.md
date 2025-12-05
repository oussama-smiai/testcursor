# Booking Clone

A modern, full-featured booking platform clone inspired by Booking.com, built with React, TypeScript, and Tailwind CSS.

![Booking Clone](https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop)

## Features

### 🔍 Search & Discovery
- **Advanced Search Bar**: Search by location, dates, guests, and rooms
- **Smart Filtering**: Filter by price range, property type, rating, and amenities
- **Real-time Results**: Instant property filtering based on search criteria

### 🏨 Property Listings
- **Rich Property Cards**: Display key information including images, ratings, price, and amenities
- **Property Types**: Hotels, Apartments, Resorts, Villas, and Hostels
- **Featured Properties**: Highlighted premium listings
- **Free Cancellation Tags**: Clear visibility of cancellation policies

### 📱 Property Details
- **Image Gallery**: Beautiful image carousel with navigation
- **Comprehensive Information**: Detailed descriptions, amenities, and reviews
- **Interactive Booking**: Easy-to-use booking form with date selection
- **Price Calculation**: Automatic total price calculation based on nights
- **Reviews & Ratings**: Guest review summary with category breakdowns

### 🎨 Modern UI/UX
- **Responsive Design**: Fully responsive layout for all screen sizes
- **Booking.com Color Scheme**: Authentic primary blue (#003580) and secondary yellow (#febb02)
- **Smooth Transitions**: Polished hover effects and animations
- **Intuitive Navigation**: Easy-to-use interface with breadcrumb navigation

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icon library
- **date-fns** - Date manipulation utilities

## Project Structure

```
booking-clone/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── Hero.tsx            # Hero section
│   │   ├── SearchBar.tsx       # Search functionality
│   │   ├── Filters.tsx         # Sidebar filters
│   │   ├── PropertyList.tsx    # Property grid
│   │   ├── PropertyCard.tsx    # Individual property card
│   │   └── PropertyDetail.tsx  # Property detail page
│   ├── data/
│   │   └── properties.ts       # Sample property data
│   ├── types.ts                # TypeScript interfaces
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── package.json                # Dependencies
├── tsconfig.json              # TypeScript config
├── vite.config.ts             # Vite config
├── tailwind.config.js         # Tailwind config
└── postcss.config.js          # PostCSS config
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn installed
- Basic knowledge of React and TypeScript

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd booking-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### Home Page
1. Use the search bar to find properties by location
2. Select check-in/check-out dates
3. Specify number of guests and rooms
4. Click "Search" to see filtered results

### Filtering
- Adjust price range with the slider
- Select property types (hotels, apartments, etc.)
- Filter by minimum guest rating
- Choose desired amenities

### Booking
1. Click on any property card to view details
2. Browse the image gallery
3. Review amenities and guest ratings
4. Select your dates in the booking card
5. Enter number of guests
6. Click "Reserve" to complete booking

## Customization

### Adding More Properties

Edit `src/data/properties.ts` to add more properties:

```typescript
{
  id: '9',
  name: 'Your Property Name',
  location: 'Location',
  city: 'City',
  country: 'Country',
  type: 'hotel',
  rating: 9.0,
  reviewCount: 1000,
  price: 200,
  currency: 'USD',
  image: 'https://...',
  images: ['https://...'],
  amenities: ['WiFi', 'Pool'],
  description: 'Description...',
  featured: true,
  freeBreakfast: true,
  freeCancellation: true,
  coordinates: { lat: 0, lng: 0 }
}
```

### Customizing Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    DEFAULT: '#003580',  // Change primary color
    dark: '#00224f',
    light: '#0057b8',
  },
  secondary: {
    DEFAULT: '#febb02',  // Change secondary color
  }
}
```

### Adding New Features

The modular component structure makes it easy to add new features:
- Add new filter types in `Filters.tsx`
- Extend property types in `types.ts`
- Add new routes in `App.tsx`

## Design Decisions

### Component Architecture
- **Separation of Concerns**: Each component has a single responsibility
- **Reusable Components**: PropertyCard can be used in multiple contexts
- **Type Safety**: Strong TypeScript types prevent runtime errors

### State Management
- **Local State**: React useState for component-level state
- **Props Drilling**: Simple prop passing for this scale
- **Future Scalability**: Can easily integrate Redux or Context API

### Styling Approach
- **Tailwind CSS**: Rapid development with utility classes
- **Responsive First**: Mobile-friendly design from the start
- **Custom Theme**: Extended Tailwind with Booking.com colors

### Performance
- **Vite**: Lightning-fast HMR during development
- **Code Splitting**: React Router automatically splits routes
- **Optimized Images**: Using Unsplash CDN with auto-optimization

## Future Enhancements

- [ ] Add authentication and user accounts
- [ ] Implement real payment processing
- [ ] Add map view with location markers
- [ ] Integrate with real hotel booking APIs
- [ ] Add user reviews and ratings system
- [ ] Implement wishlist/favorites functionality
- [ ] Add email confirmation system
- [ ] Multi-language support
- [ ] Currency converter
- [ ] Advanced search with more filters
- [ ] Recently viewed properties
- [ ] Property comparison feature

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Design inspiration from Booking.com
- Images from [Unsplash](https://unsplash.com)
- Icons from [Lucide](https://lucide.dev)

## Contact

For questions or feedback, please open an issue on GitHub.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
