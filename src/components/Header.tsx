import { Link } from 'react-router-dom';
import { Hotel, Menu, User, Globe } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
            <Hotel size={32} />
            <span>Booking Clone</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-2 hover:bg-primary-dark px-4 py-2 rounded-lg transition">
              <Globe size={18} />
              <span>USD</span>
            </button>
            <button className="flex items-center gap-2 hover:bg-primary-dark px-4 py-2 rounded-lg transition">
              <User size={18} />
              <span>Sign in</span>
            </button>
            <button className="bg-white text-primary px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
              Register
            </button>
          </nav>

          <button className="md:hidden">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
