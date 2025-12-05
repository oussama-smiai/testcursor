#!/bin/bash

# Hotel Booking App - Setup Verification Script
# This script verifies that all necessary files and dependencies are in place

echo "🏨 Hotel Booking Application - Setup Verification"
echo "=================================================="
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  ✅ Node.js $NODE_VERSION found"
else
    echo "  ❌ Node.js not found. Please install Node.js v16 or higher."
    exit 1
fi

# Check npm
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  ✅ npm $NPM_VERSION found"
else
    echo "  ❌ npm not found. Please install npm."
    exit 1
fi

# Check backend files
echo ""
echo "✓ Checking backend files..."
if [ -f "backend/server.js" ] && [ -f "backend/database.js" ] && [ -f "backend/package.json" ]; then
    echo "  ✅ Backend files present"
else
    echo "  ❌ Backend files missing"
    exit 1
fi

# Check frontend files
echo "✓ Checking frontend files..."
if [ -f "frontend/index.html" ] && [ -f "frontend/vite.config.js" ] && [ -f "frontend/package.json" ]; then
    echo "  ✅ Frontend files present"
else
    echo "  ❌ Frontend files missing"
    exit 1
fi

# Check frontend components
echo "✓ Checking frontend components..."
COMPONENTS=("Header.jsx" "Footer.jsx" "SearchBar.jsx" "HotelCard.jsx" "RoomCard.jsx")
MISSING_COMPONENTS=0
for component in "${COMPONENTS[@]}"; do
    if [ ! -f "frontend/src/components/$component" ]; then
        echo "  ❌ Missing: $component"
        MISSING_COMPONENTS=$((MISSING_COMPONENTS + 1))
    fi
done
if [ $MISSING_COMPONENTS -eq 0 ]; then
    echo "  ✅ All 5 components present"
else
    exit 1
fi

# Check frontend pages
echo "✓ Checking frontend pages..."
PAGES=("HomePage.jsx" "HotelDetailsPage.jsx" "BookingPage.jsx" "ConfirmationPage.jsx")
MISSING_PAGES=0
for page in "${PAGES[@]}"; do
    if [ ! -f "frontend/src/pages/$page" ]; then
        echo "  ❌ Missing: $page"
        MISSING_PAGES=$((MISSING_PAGES + 1))
    fi
done
if [ $MISSING_PAGES -eq 0 ]; then
    echo "  ✅ All 4 pages present"
else
    exit 1
fi

# Check documentation
echo "✓ Checking documentation..."
if [ -f "README.md" ] && [ -f "QUICKSTART.md" ]; then
    echo "  ✅ Documentation present"
else
    echo "  ❌ Documentation missing"
    exit 1
fi

echo ""
echo "=================================================="
echo "✅ All checks passed! Project structure is valid."
echo ""
echo "📋 Next steps:"
echo "  1. Install dependencies: npm run install:all"
echo "  2. Start backend:        cd backend && npm run dev"
echo "  3. Start frontend:       cd frontend && npm run dev"
echo "  4. Open browser:         http://localhost:3000"
echo ""
echo "📖 See QUICKSTART.md for detailed instructions"
echo "=================================================="
