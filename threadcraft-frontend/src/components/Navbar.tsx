import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import { useAuth } from '../context/AuthContext';
import { User } from 'lucide-react';

export default function Navbar() {
  const { itemCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { isAuthenticated } = useAuth(); // Removed 'user' since we only need isAuthenticated here

  return (
    <nav className="sticky top-0 z-50 w-full bg-bg/80 border-b border-white/5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo - Running Man Badge */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-[#0F172A] text-white p-2 rounded-md flex items-center justify-center group-hover:bg-[#333333] transition-colors duration-300">
            <svg 
              viewBox="0 0 24 24" 
              className="w-6 h-6 text-white group-hover:text-[#FF7A00] transition-colors" 
              fill="currentColor"
            >
              <circle cx="15" cy="4" r="2.5" />
              <path d="M11.5 7.5L8 11l-3-1 1-2 2 1 2-2.5h3l2 2 2 1-1 2-2-1-1.5-1z" />
              <path d="M9 12l-3.5 5.5-1.5 2.5h2l2.5-3.5 2.5 3.5h2.5l-2.5-5-1-2z" />
              <path d="M13 11.5l2 2.5 2 3h2l-2-4-1.5-2z" />
              <path d="M2 8h3v1.5H2z" />
              <path d="M1 11h4v1.5H1z" />
              <path d="M2 14h2v1.5H2z" />
            </svg>
          </div>
          
          <span className="font-sora font-extrabold text-xl text-white tracking-tighter uppercase mt-0.5 flex items-center">
            GURA<span className="text-[#FF7A00] italic font-black">faster</span>
          </span>
        </Link>

        {/* Links (Hidden on mobile) */}
        <div className="hidden md:flex items-center gap-8 text-sm text-text-dim">
          <Link to="/" className="hover:text-white transition-colors">Drops</Link>
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-6">
          {isAuthenticated ? (
            <Link 
              to="/account" 
              className="flex items-center gap-2 text-sm font-mono text-white hover:text-[#FF7A00] transition-colors"
            >
              <User size={18} />
              <span className="hidden sm:block">My Account</span>
            </Link>
          ) : (
            <Link 
              to="/login" 
              className="flex items-center gap-2 text-sm font-mono text-[#A0A0A6] hover:text-white transition-colors"
            >
              <User size={18} />
              <span className="hidden sm:block">Sign In</span>
            </Link>
          )}
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="bg-white text-black px-4 md:px-5 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors"
          >
            Cart ({itemCount})
          </button>
        </div>
      </div>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </nav>
  );
}