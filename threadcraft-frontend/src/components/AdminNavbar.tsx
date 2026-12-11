import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect, useRef } from 'react';

export default function AdminNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full bg-card border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Admin Logo - Running Man Badge */}
        <Link to="/admin" className="flex items-center gap-3 group">
          <div className="bg-[#0F172A] text-white p-2 rounded-md flex items-center justify-center group-hover:bg-[#333333] transition-colors duration-300">
            <svg 
              viewBox="0 0 24 24" 
              className="w-5 h-5 text-white group-hover:text-[#FF7A00] transition-colors" 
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
          
          <span className="font-sora font-extrabold text-xl text-white tracking-tighter uppercase mt-0.5 flex items-center gap-2">
            GURA<span className="text-white italic font-black">faster</span>
            
            {/* DYNAMIC ROLE BADGE */}
            {user?.role === 'OWNER' && (
              <span className="text-[10px] text-[#FF7A00] font-mono tracking-widest font-normal border border-[#FF7A00]/30 bg-[#FF7A00]/10 px-1.5 py-0.5 rounded">
                OWNER
              </span>
            )}
            {user?.role === 'STAFF' && (
              <span className="text-[10px] text-[#8B6BFF] font-mono tracking-widest font-normal border border-[#8B6BFF]/30 bg-[#8B6BFF]/10 px-1.5 py-0.5 rounded">
                STAFF
              </span>
            )}
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-mono text-text-dim uppercase tracking-widest">
          <Link to="/admin" className="hover:text-white transition-colors">Dashboard</Link>
          <Link to="/admin/orders" className="hover:text-white transition-colors">Orders</Link>
          <Link to="/admin/stock" className="hover:text-white transition-colors">Stock</Link>
          <Link to="/admin/products" className="hover:text-white transition-colors">Products</Link>
          
          {/* ONLY OWNER CAN SEE STAFF LINK */}
          {user?.role === 'OWNER' && (
            <Link to="/admin/staff" className="hover:text-white transition-colors">Staff</Link>
          )}
        </div>

        {/* Account Menu */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 rounded-full bg-violet/20 border border-violet/40 flex items-center justify-center text-violet font-bold hover:bg-violet/30 transition-colors"
          >
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-white/10 rounded-xl shadow-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-white/10">
                <p className="text-white text-sm font-semibold">{user?.firstName} {user?.lastName}</p>
                <p className="text-text-dim text-xs font-mono">{user?.email}</p>
              </div>
              <Link 
                to="/admin/settings" 
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-sm text-text-dim hover:bg-white/5 hover:text-white transition-colors"
              >
                Settings & Security
              </Link>
              <button 
                onClick={async () => {
                  await logout();
                  navigate('/login');
                }}
                className="w-full text-left px-4 py-3 text-sm text-coral hover:bg-white/5 transition-colors border-t border-white/10"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}