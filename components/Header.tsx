'use client'

import Link from 'next/link'
import { FaBed, FaUser, FaHeart } from 'react-icons/fa'

export default function Header() {
  return (
    <header className="bg-primary text-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <FaBed className="text-2xl" />
            <span className="text-xl font-bold">Booking.clone</span>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-secondary transition-colors">
              Stays
            </Link>
            <Link href="/" className="hover:text-secondary transition-colors">
              Flights
            </Link>
            <Link href="/" className="hover:text-secondary transition-colors">
              Car rentals
            </Link>
            <Link href="/" className="hover:text-secondary transition-colors">
              Attractions
            </Link>
            <Link href="/" className="hover:text-secondary transition-colors">
              Airport taxis
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="hover:text-secondary transition-colors">
              <FaHeart className="text-xl" />
            </button>
            <button className="flex items-center space-x-2 bg-white text-primary px-4 py-2 rounded-md hover:bg-gray-100 transition-colors">
              <FaUser />
              <span className="hidden md:inline">Sign in</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
