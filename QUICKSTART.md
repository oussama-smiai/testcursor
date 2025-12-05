# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit `http://localhost:5173`

---

## 📦 What's Included

✅ **8 Sample Properties** with real images and data  
✅ **Advanced Search** with location, dates, guests  
✅ **Smart Filters** by price, type, rating, amenities  
✅ **Property Details** with image gallery and booking  
✅ **Responsive Design** works on mobile, tablet, desktop  
✅ **Type-Safe Code** with TypeScript  
✅ **Modern UI** with Tailwind CSS  

---

## 🎯 Key Features to Try

1. **Search Properties**
   - Enter a city name (e.g., "New York", "Miami")
   - Select dates and number of guests
   - Click "Search"

2. **Apply Filters**
   - Adjust price slider
   - Select property types
   - Choose minimum rating
   - Filter by amenities

3. **View Property Details**
   - Click any property card
   - Browse image gallery
   - Check amenities and reviews
   - Fill booking form

4. **Make a Reservation**
   - Select check-in/check-out dates
   - Enter number of guests
   - Click "Reserve"

---

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint checks |

---

## 📂 Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Top navigation
│   ├── Hero.tsx        # Hero section
│   ├── SearchBar.tsx   # Search interface
│   ├── Filters.tsx     # Filter sidebar
│   ├── PropertyList.tsx    # Property grid
│   ├── PropertyCard.tsx    # Property card
│   └── PropertyDetail.tsx  # Detail page
├── data/
│   └── properties.ts   # Sample data
├── types.ts            # TypeScript types
├── App.tsx            # Main app
└── main.tsx           # Entry point
```

---

## 🎨 Customization

### Add More Properties
Edit `src/data/properties.ts`

### Change Colors
Edit `tailwind.config.js`

### Add New Features
Create components in `src/components/`

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

**Dependencies not installing?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Build errors?**
```bash
# Run type check
npm run build
```

---

## 💡 Tips

- Use the search bar to filter properties by city
- Try different filter combinations
- Click property images to view gallery
- All images are from Unsplash (free)
- No backend required - runs entirely in browser

---

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Happy Coding! 🚀**

For detailed information, see [README.md](README.md)
