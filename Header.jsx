'use client';
import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { activeSection, setActiveSection, cart, user } = useApp();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'profile', label: user ? 'Profile' : 'Login' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass-morphism py-3 neon-glow' : 'py-6 bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo - Text Only */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <span className="text-4xl font-black font-exo text-gradient-static group-hover:animate-gradient transition-all duration-300">
              DRAVEN
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                className={`relative px-4 py-2 font-semibold font-exo transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'text-[#00f5d4] scale-110' 
                    : 'text-[#cbd5e1] hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-[#00f5d4] transition-all duration-300 ${
                  activeSection === item.id ? 'w-full' : 'group-hover:w-full'
                }`}></span>
              </a>
            ))}
            
            {/* Cart Icon */}
            <div className="relative">
              <a href="#cart" onClick={() => setActiveSection('cart')} className="relative px-4 py-2 font-semibold font-exo text-[#cbd5e1] hover:text-white transition-colors duration-300">
                🛒 Cart
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-[#f472b6] to-[#c084fc] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </a>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              {isMenuOpen ? '✕' : '☰'}
            </div>
          </button>

          {/* CTA Button */}
          <button className="hidden md:block relative overflow-hidden group bg-gradient-to-r from-[#00f5d4] to-[#60a5fa] text-white px-8 py-3 rounded-xl font-bold font-exo transition-all duration-300 hover:scale-105 hover:neon-glow">
            <span className="relative z-10">GET STARTED</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#c084fc] to-[#f472b6] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 glass-morphism rounded-2xl p-6 border border-white/10">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`px-4 py-3 font-semibold font-exo transition-all duration-300 rounded-lg ${
                    activeSection === item.id 
                      ? 'bg-gradient-to-r from-[#00f5d4] to-[#60a5fa] text-white' 
                      : 'text-[#cbd5e1] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a 
                href="#cart" 
                onClick={() => {
                  setActiveSection('cart');
                  setIsMenuOpen(false);
                }}
                className="px-4 py-3 font-semibold font-exo text-[#cbd5e1] hover:text-white transition-colors duration-300 flex items-center justify-between rounded-lg hover:bg-white/5"
              >
                <span>🛒 Cart</span>
                {cart.length > 0 && (
                  <span className="bg-gradient-to-r from-[#f472b6] to-[#c084fc] text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}