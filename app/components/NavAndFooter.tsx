'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../lib/cartContext';
import CartSidebar from './CartSidebar';
import EgyptianLogo from './EgyptianLogo';

export function ModernNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();

  const categories = ['Antiques', 'Souvenirs', 'Pardis', 'Clothes', 'Metals'];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl shadow-xl py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <EgyptianLogo size={50} />
              <span className="text-xl font-bold text-yellow-400 tracking-wider uppercase">SAMARTETY</span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {categories.map((category, index) => (
                <Link key={category} href={`/products/${category.toLowerCase()}`}>
                  <button 
                    className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all hover:scale-105"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {category}
                  </button>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Link href="/contact">
                <button className="hidden sm:flex px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">
                  Contact
                </button>
              </Link>
              <Link href="/signin">
                <button className="hidden sm:flex px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">
                  Sign In
                </button>
              </Link>
              <Link href="/signup">
                <button className="hidden sm:flex px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 text-sm font-bold rounded-full hover:from-yellow-300 hover:to-yellow-400 shadow-lg hover:shadow-yellow-500/40 hover:-translate-y-0.5">
                  Sign Up
                </button>
              </Link>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all hover:scale-110"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all hover:scale-110"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="lg:hidden mt-4 py-4 border-t border-white/10">
              {categories.map((category) => (
                <Link key={category} href={`/products/${category.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-all hover:translate-x-2">
                    {category}
                  </button>
                </Link>
              ))}
              <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg">
                  Contact
                </button>
              </Link>
            </div>
          )}
        </div>
      </nav>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export function Newsletter() {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Stay Updated
        </h2>
        <p className="text-slate-400 mb-8">Subscribe to get the latest news and exclusive offers</p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400"
          />
          <button className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-bold rounded-full hover:from-yellow-300 hover:to-yellow-400 shadow-lg hover:shadow-yellow-500/40 hover:-translate-y-1">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <EgyptianLogo size={40} />
            </div>
            <p className="text-slate-400 text-sm">
              Curators of Ancient Egyptian Heritage and Timeless Treasures
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><Link href="/products/antiques" className="hover:text-yellow-400 transition-colors">Antiques</Link></li>
              <li><Link href="/products/souvenirs" className="hover:text-yellow-400 transition-colors">Souvenirs</Link></li>
              <li><Link href="/products/pardis" className="hover:text-yellow-400 transition-colors">Jewelry</Link></li>
              <li><Link href="/products/clothes" className="hover:text-yellow-400 transition-colors">Clothes</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li><Link href="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link></li>
              <li><Link href="/signin" className="hover:text-yellow-400 transition-colors">Sign In</Link></li>
              <li><Link href="/signup" className="hover:text-yellow-400 transition-colors">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li className="hover:text-yellow-400 transition-colors">📍 Cairo, Egypt</li>
              <li className="hover:text-yellow-400 transition-colors">📞 +20 (123) 456-7890</li>
              <li className="hover:text-yellow-400 transition-colors">📧 info@samartety.com</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm">© 2025 Samartety. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

