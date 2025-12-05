import { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const [searchParams, setSearchParams] = useState({
    city: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchParams);
  };

  const handleChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value
    });
  };

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="search-bar-wrapper">
      <form className="search-bar" onSubmit={handleSubmit}>
        <div className="search-field">
          <label htmlFor="city" className="search-label">
            📍 Destination
          </label>
          <input
            type="text"
            id="city"
            name="city"
            className="search-input"
            placeholder="Where are you going?"
            value={searchParams.city}
            onChange={handleChange}
          />
        </div>

        <div className="search-field">
          <label htmlFor="checkIn" className="search-label">
            📅 Check-in
          </label>
          <input
            type="date"
            id="checkIn"
            name="checkIn"
            className="search-input"
            min={today}
            value={searchParams.checkIn}
            onChange={handleChange}
          />
        </div>

        <div className="search-field">
          <label htmlFor="checkOut" className="search-label">
            📅 Check-out
          </label>
          <input
            type="date"
            id="checkOut"
            name="checkOut"
            className="search-input"
            min={searchParams.checkIn || today}
            value={searchParams.checkOut}
            onChange={handleChange}
          />
        </div>

        <div className="search-field">
          <label htmlFor="guests" className="search-label">
            👥 Guests
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            className="search-input"
            min="1"
            max="10"
            value={searchParams.guests}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary search-button">
          🔍 Search
        </button>
      </form>
    </div>
  );
}

export default SearchBar;
