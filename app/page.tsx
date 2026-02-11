'use client';

import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

// Pharaonic Eye Logo Component
function PharaonicLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="50"
        height="50"
        viewBox="0 0 100 100"
        className="text-blue-600 dark:text-blue-400"
      >
        {/* Outer Eye Shape */}
        <ellipse cx="50" cy="50" rx="35" ry="25" fill="none" stroke="currentColor" strokeWidth="2" />
        
        {/* Inner Iris Circle */}
        <circle cx="50" cy="50" rx="15" fill="currentColor" />
        
        {/* Eye Pupil */}
        <circle cx="50" cy="50" rx="8" fill="white" />
        
        {/* Upper Eye Curve */}
        <path
          d="M 20 50 Q 30 35 50 32 Q 70 35 80 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        
        {/* Lower Eye Curve */}
        <path
          d="M 20 50 Q 30 65 50 68 Q 70 65 80 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        
        {/* Eye Detail Lines (Pharaonic style) */}
        <path d="M 45 45 L 50 50 L 45 55" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M 55 45 L 50 50 L 55 55" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
      
      <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
        Samartety
      </h1>
    </div>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const categories = ['Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Books'];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo with Pharaonic Eye */}
            <PharaonicLogo />

            {/* Desktop Categories */}
            <div className="hidden md:flex items-center gap-6">
              {categories.map((category) => (
                <button
                  key={category}
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Cart and Mobile Menu */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-700 dark:text-gray-300"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Categories Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className="block w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to Samartety
          </h2>
          <p className="text-xl mb-6">
            Discover amazing products at unbeatable prices
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Shop Now
          </button>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
          Featured Products
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((product) => (
            <div
              key={product}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">Product {product}</span>
              </div>
              <div className="p-4">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Product {product}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  High-quality product with great features
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                    ${50 + product * 10}
                  </span>
                  <button 
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                    onClick={() => setCartCount(prev => prev + 1)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">&copy; 2026 Samartety. All rights reserved.</p>
          <p className="text-gray-400">Your trusted e-commerce partner</p>
        </div>
      </footer>
    </div>
  );
}

