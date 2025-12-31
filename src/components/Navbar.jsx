import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../hooks/useCart.jsx';
import { Heart, ShoppingBag, X, Menu, Search } from 'lucide-react'; 

const Navbar = ({ openCart }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  
  const lastScrollY = useRef(0);
  const { cart } = useCart();

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const isActive = (path) => location.pathname === path;

  // Handle Scroll Effects
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper for Link Styling
  const getNavClasses = (path, isMobile = false) => {
    // Desktop: Light Text, Gold Hover, Gold Active
    if (!isMobile) {
      const baseClasses = `font-sans font-medium text-sm tracking-widest uppercase transition-all duration-300 px-4 py-2 rounded-full`;
      const activeState = isActive(path) 
        ? "text-[#D4AF37] bg-white/5" 
        : "text-gray-300 hover:text-[#D4AF37]";
      return `${baseClasses} ${activeState}`;
    }

    // Mobile
    const baseClasses = `flex w-full items-center justify-start text-lg font-medium py-4 border-b border-gray-800 transition-colors duration-200`;
    const activeState = isActive(path) ? "text-[#D4AF37] pl-4 border-l-2 border-[#D4AF37]" : "text-gray-300 hover:text-[#D4AF37] hover:pl-2";
    return `${baseClasses} ${activeState}`;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 flex items-center justify-between
        ${isScrolled ? 'py-4 bg-[#1A1A1A]/90 backdrop-blur-md shadow-lg border-b border-[#333]' : 'py-6 bg-transparent border-b border-white/5'} 
        ${isVisible ? 'translate-y-0' : '-translate-y-full'} 
        `}
      >
        {/* 1. Company Logo */}
        <Link 
          to="/" 
          className="flex items-center gap-3 flex-shrink-0 group" 
          onClick={closeMobileMenu}
        >
          <img
            src="/ManorLogo.png"
            alt="ManorLogo"
            className="h-10 md:h-12 w-auto object-contain brightness-0 invert" // Inverts logo to white if it's black
          />
          <div className="flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-serif font-bold tracking-widest text-white group-hover:text-[#D4AF37] transition-colors">MANOR</span>
          </div>
        </Link>

        {/* 2. Desktop Navigation Links */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-2 lg:gap-6">
          <Link to="/" className={getNavClasses('/')}>Home</Link>
          <Link to="/products" className={getNavClasses('/products')}>Collection</Link>
          <Link to="/gifts" className={getNavClasses('/gifts')}>Gifting</Link>
          <Link to="/about" className={getNavClasses('/about')}>Heritage</Link>
        </div>

        {/* 3. Right Side Icons */}
        <div className="flex items-center gap-6 flex-shrink-0">
          
          <button onClick={() => setShowSearch(!showSearch)} className="text-white hover:text-[#D4AF37] transition-colors">
            <Search className="w-5 h-5" strokeWidth={1.5} />
          </button>

          <Link
            to="/favourites"
            className={`hidden sm:flex items-center gap-2 transition-colors ${isActive('/favourites') ? 'text-[#D4AF37]' : 'text-white hover:text-[#D4AF37]'}`}
          >
            <Heart className="w-5 h-5" strokeWidth={1.5} />
          </Link>

          {/* Cart Icon */}
          <div
            className="relative flex items-center gap-2 cursor-pointer text-white hover:text-[#D4AF37] transition-colors"
            onClick={(e) => { e.preventDefault(); openCart(); }}
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            {cart.length > 0 && (
              <span className="bg-[#D4AF37] text-[#1A1A1A] rounded-full text-[10px] w-4 h-4 flex items-center justify-center font-bold absolute -top-1.5 -right-1.5 animate-bounce-in">
                {cart.length}
              </span>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden flex items-center justify-center text-white hover:text-[#D4AF37] transition-colors"
            onClick={toggleMobileMenu}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
          </button>
        </div>

        {/* 4. Mobile Menu Dropdown */}
        <div 
          className={`md:hidden fixed inset-x-0 bg-[#1A1A1A] shadow-2xl z-40 flex flex-col px-8 pt-8 pb-12 gap-2 transition-all duration-300 ease-in-out border-b border-[#D4AF37]/30 ${
            mobileMenuOpen ? 'top-[72px] opacity-100' : '-top-[400px] opacity-0 pointer-events-none'
          }`}
        >
          <Link to="/" className={getNavClasses('/', true)} onClick={closeMobileMenu}>Home</Link>
          <Link to="/products" className={getNavClasses('/products', true)} onClick={closeMobileMenu}>Collection</Link>
          <Link to="/gifts" className={getNavClasses('/gifts', true)} onClick={closeMobileMenu}>Gifting</Link>
          <Link to="/about" className={getNavClasses('/about', true)} onClick={closeMobileMenu}>Heritage</Link>
        </div>
      </nav>

      {/* Search Bar Overlay */}
      {showSearch && (
          <div className="fixed top-[80px] left-0 right-0 bg-[#1A1A1A] p-6 shadow-2xl z-40 flex justify-center animate-fade-in border-b border-[#333]">
              <input 
                type="text" 
                placeholder="Search for premium teas..." 
                className="w-full max-w-lg bg-[#242424] border border-[#333] rounded-full px-6 py-3 text-white focus:border-[#D4AF37] placeholder-gray-500" 
                autoFocus
              />
          </div>
      )}
    </>
  );
};

export default Navbar;