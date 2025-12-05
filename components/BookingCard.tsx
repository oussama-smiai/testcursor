'use client'

import { useState } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { FaCalendar, FaUser } from 'react-icons/fa'
import { Property } from '@/lib/types'

interface BookingCardProps {
  property: Property
}

export default function BookingCard({ property }: BookingCardProps) {
  const [checkIn, setCheckIn] = useState<Date | null>(new Date())
  const [checkOut, setCheckOut] = useState<Date | null>(new Date(Date.now() + 86400000 * 7))
  const [guests, setGuests] = useState(2)
  const [rooms, setRooms] = useState(1)

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
      return nights > 0 ? nights : 0
    }
    return 0
  }

  const nights = calculateNights()
  const totalPrice = nights * property.pricePerNight * rooms

  const handleReserve = () => {
    alert(`Booking confirmed!\n\nProperty: ${property.name}\nCheck-in: ${checkIn?.toLocaleDateString()}\nCheck-out: ${checkOut?.toLocaleDateString()}\nGuests: ${guests}\nRooms: ${rooms}\nTotal: $${totalPrice}`)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <div className="text-3xl font-bold text-primary mb-1">
          ${property.pricePerNight}
        </div>
        <div className="text-sm text-gray-600">per night</div>
      </div>

      <div className="space-y-4 mb-6">
        {/* Check-in Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaCalendar className="inline mr-2" />
            Check-in
          </label>
          <DatePicker
            selected={checkIn}
            onChange={(date) => setCheckIn(date)}
            selectsStart
            startDate={checkIn}
            endDate={checkOut}
            minDate={new Date()}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Check-out Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaCalendar className="inline mr-2" />
            Check-out
          </label>
          <DatePicker
            selected={checkOut}
            onChange={(date) => setCheckOut(date)}
            selectsEnd
            startDate={checkIn}
            endDate={checkOut}
            minDate={checkIn || new Date()}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FaUser className="inline mr-2" />
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </div>

        {/* Rooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rooms
          </label>
          <select
            value={rooms}
            onChange={(e) => setRooms(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'room' : 'rooms'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="border-t pt-4 mb-4">
        <div className="flex justify-between text-gray-700 mb-2">
          <span>${property.pricePerNight} × {nights} nights × {rooms} {rooms === 1 ? 'room' : 'rooms'}</span>
          <span>${totalPrice}</span>
        </div>
        <div className="flex justify-between text-gray-700 mb-2">
          <span>Service fee</span>
          <span>${(totalPrice * 0.1).toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-2">
          <span>Total</span>
          <span className="text-primary">${(totalPrice * 1.1).toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={handleReserve}
        className="w-full bg-primary hover:bg-primary-dark text-white py-3 rounded-md font-bold transition-colors"
      >
        Reserve
      </button>

      <p className="text-xs text-gray-500 text-center mt-4">
        You won&apos;t be charged yet
      </p>
    </div>
  )
}
