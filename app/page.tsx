'use client';

import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/app/lib/cartContext';
import { getFeaturedProducts, Product } from '@/app/lib/products';
import CartSidebar from '@/app/components/CartSidebar';
import HeaderBanner from '@/app/components/HeaderBanner';
import EgyptianLogo from '@/app/components/EgyptianLogo';
import Link from 'next/link';

// Component to display product as a museum artifact/statue with gradient background
function ArtifactDisplay({ emoji, name, size = 'normal' }: { emoji: string; name: string; size?: 'normal' | 'large' }) {
  const sizeClasses = size === 'large' 
    ? 'text-8xl' 
    : 'text-7xl';
  
  // Generate a consistent gradient based on the name
  const gradients = [
    'from-yellow-400/30 via-amber-500/20 to-orange-600/30',
    'from-blue-400/30 via-cyan-500/20 to-teal-600/30',
    'from-purple-400/30 via-pink-500/20 to-rose-600/30',
    'from-green-400/30 via-emerald-500/20 to-teal-600/30',
    'from-red-400/30 via-orange-500/20 to-amber-600/30',
  ];
  
  const gradientIndex = name.length % gradients.length;
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Pedestal/Base */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4/5 h-4 bg-gradient-to-b from-yellow-700 to-yellow-900 rounded-sm opacity-80" />
      
      {/* Display stand - marble-like */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-gradient-to-b from-slate-100 to-slate-300 rounded-sm shadow-inner" />
      
      {/* Main artifact container with glow effect */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Elegant gradient background instead of emoji */}
        <div className={`absolute inset-0 bg-gradient-to-b ${gradients[gradientIndex]} rounded-full blur-xl scale-150`} />
        
        {/* The artifact/emoji */}
        <span className={`${sizeClasses} relative z-20 drop-shadow-2xl filter`}>
          {emoji}
        </span>
        
        {/* Shine effect */}
        <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-white/30 rounded-full blur-md" />
      </div>
      
      {/* Glass case reflection */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-lg" />
    </div>
  );
}

// Component for product card with museum display look - Enhanced
function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useCart();
  const isExternalImage = product.image.startsWith('http');
  
  // Generate elegant gradient backgrounds for cards
  const cardGradients = [
    'from-yellow-50 via-amber-100 to-orange-200',
    'from-blue-50 via-cyan-100 to-teal-200',
    'from-purple-50 via-pink-100 to-rose-200',
    'from-green-50 via-emerald-100 to-teal-200',
    'from-slate-50 via-gray-100 to-zinc-200',
  ];
  
  const gradientIndex = product.id % cardGradients.length;
  
  return (
    <div 
      className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 dark:border-slate-700 hover:border-yellow-400/30 hover-lift stagger-item"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <Link href={`/product/${product.id}`}>
        <div className={`relative aspect-square bg-gradient-to-br ${gradientIndex} dark:from-slate-700 dark:via-slate-800 dark:to-slate-900 overflow-hidden`}>
          {/* Display pedestal */}
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-yellow-900/30 to-transparent" />
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-3 bg-gradient-to-b from-slate-300 to-slate-500 dark:from-slate-600 dark:to-slate-800 rounded-sm" />
          
          {isExternalImage ? (
            <>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x400?text=Image+Not+Found';
                }}
              />
              {/* Image frame effect */}
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-t-2xl" />
            </>
          ) : (
            <ArtifactDisplay emoji={product.image} name={product.name} />
          )}
          
          {/* Category badge */}
          <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-full shadow-md glass hover:scale-105 transition-transform">
            {product.category}
          </div>
          
          {/* Featured sparkle with animation */}
          {product.featured && (
            <div className="absolute top-3 left-3 animate-pulse">
              <span className="text-yellow-400 drop-shadow-lg animate-float">✨</span>
            </div>
          )}
          
          {/* Hover overlay with shine */}
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      
      <div className="p-5">
        <Link href={`/product/${product.id}`}>
          <h4 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-yellow-500 transition-colors line-clamp-1">
            {product.name}
          </h4>
        </Link>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-yellow-500">${product.price}</span>
          <button
            onClick={() => addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              quantity: 1,
            })}
            className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold rounded-full hover:bg-yellow-500 dark:hover:bg-yellow-500 transition-all duration-300 shadow-lg hover:shadow-yellow-500/30 hover:-translate-y-0.5 btn-pulse shine-effect"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

// Modern Navigation - Enhanced with glassmorphism
function ModernNav() {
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
          ? 'bg-slate-900/95 backdrop-blur-xl shadow-xl shadow-black/20 py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo - Custom Egyptian Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <EgyptianLogo size={50} />
              <span className="text-xl font-bold text-yellow-400 tracking-wider uppercase" style={{ fontFamily: 'var(--font-cinzel)' }}>SAMARTETY</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1">
              {categories.map((category, index) => (
                <Link key={category} href={`/products/${category.toLowerCase()}`}>
                  <button 
                    className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 hover:scale-105 stagger-item"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {category}
                  </button>
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              <Link href="/contact">
                <button className="hidden sm:flex px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors hover:scale-105 transition-transform">
                  Contact
                </button>
              </Link>

              <Link href="/signin">
                <button className="hidden sm:flex px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors hover:scale-105 transition-transform">
                  Sign In
                </button>
              </Link>

              <Link href="/signup">
                <button className="hidden sm:flex px-5 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 text-sm font-bold rounded-full hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 hover:-translate-y-0.5 btn-pulse">
                  Sign Up
                </button>
              </Link>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200 hover:scale-110"
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-gradient-to-r from-red-500 to-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-scaleIn">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all hover:scale-110"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu - Enhanced with animations */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 py-4 border-t border-white/10 animate-fadeInUp">
              {categories.map((category, index) => (
                <Link key={category} href={`/products/${category.toLowerCase()}`}>
                  <button
                    className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors stagger-item hover:translate-x-2"
                    style={{ animationDelay: `${index * 0.05}s` }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {category}
                  </button>
                </Link>
              ))}
              <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-2">
                <Link href="/contact">
                  <button className="w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors hover:translate-x-2">
                    Contact
                  </button>
                </Link>
                <Link href="/signin">
                  <button className="w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors hover:translate-x-2">
                    Sign In
                  </button>
                </Link>
                <Link href="/signup">
                  <button className="w-full text-left px-4 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-bold rounded-lg hover:from-yellow-300 hover:to-yellow-400 transition-all hover:-translate-y-0.5">
                    Sign Up
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 page-transition">
      {/* Modern Navigation */}
      <ModernNav />

      {/* Hero Banner */}
      <HeaderBanner />

      {/* Categories Section - Enhanced with animations */}
      <section className="py-16 bg-white dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12 animate-fadeInUp">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Shop by Category
            </h2>
            <p className="text-slate-600 dark:text-slate-400">Explore our curated collections</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'Antiques', icon: '📜', gradient: 'from-amber-100 to-yellow-200' },
              { name: 'Souvenirs', icon: '🎁', gradient: 'from-blue-100 to-cyan-200' },
              { name: 'Pardis', icon: '💎', gradient: 'from-purple-100 to-pink-200' },
              { name: 'Clothes', icon: '👔', gradient: 'from-green-100 to-emerald-200' },
              { name: 'Metals', icon: '⚙️', gradient: 'from-slate-100 to-zinc-200' }
            ].map((cat, idx) => (
              <Link key={cat.name} href={`/products/${cat.name.toLowerCase()}`}>
                <div 
                  className={`group p-6 rounded-2xl bg-gradient-to-br ${cat.gradient} dark:from-slate-700 dark:to-slate-600 hover:scale-105 hover:shadow-xl border border-slate-200 dark:border-slate-600 hover:border-yellow-400/30 transition-all duration-300 cursor-pointer text-center hover-lift stagger-item`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 icon-bounce">{cat.icon}</div>
                  <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section - Enhanced */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12 animate-fadeInUp">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                Featured Treasures
              </h2>
              <p className="text-slate-600 dark:text-slate-400">Handpicked selections from our collection</p>
            </div>
            <Link href="/products/souvenirs">
              <button className="hidden sm:flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-full hover:bg-slate-800 dark:hover:bg-slate-100 transition-all hover:scale-105 hover:shadow-lg">
                View All <span className="text-lg">→</span>
              </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - Enhanced with glassmorphism */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-fadeInUp">
            Stay Updated
          </h2>
          <p className="text-slate-400 mb-8 animate-fadeInUp delay-100">Subscribe to get the latest news and exclusive offers</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-fadeInUp delay-200">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 transition-all glass"
            />
            <button className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-bold rounded-full hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 hover:-translate-y-1 btn-pulse">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer - Enhanced */}
      <footer className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="mb-4 hover:scale-110 transition-transform inline-block">
                <EgyptianLogo size={40} />
              </div>
              <p className="text-slate-400 text-sm">
                Curators of Ancient Egyptian Heritage and Timeless Treasures
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/products/antiques" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Antiques</Link></li>
                <li><Link href="/products/souvenirs" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Souvenirs</Link></li>
                <li><Link href="/products/pardis" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Jewelry</Link></li>
                <li><Link href="/products/clothes" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Clothes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/contact" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Contact</Link></li>
                <li><Link href="/signin" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Sign In</Link></li>
                <li><Link href="/signup" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Sign Up</Link></li>
                <li><Link href="/admin" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Admin</Link></li>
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
    </div>
  );
}

