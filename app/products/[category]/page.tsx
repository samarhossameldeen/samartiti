'use client';

import { ShoppingCart, Menu, X, ArrowLeft, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/app/lib/cartContext';
import { getProductsByCategory, Product } from '@/app/lib/products';
import { sectionBackgrounds } from '@/app/lib/sections';
import CartSidebar from '@/app/components/CartSidebar';
import EgyptianLogo from '@/app/components/EgyptianLogo';
import Link from 'next/link';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { addItem } = useCart();
  const [showCart, setShowCart] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [formattedCategory, setFormattedCategory] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState<number | null>(null);

  useEffect(() => {
    const loadCategory = async () => {
      const resolvedParams = await params;
      const decodedCategory = decodeURIComponent(resolvedParams.category);
      setCategoryName(decodedCategory);
      setFormattedCategory(decodedCategory.charAt(0).toUpperCase() + decodedCategory.slice(1));
      setProducts(getProductsByCategory(decodedCategory as any));
      setLoading(false);
    };
    
    loadCategory();
  }, [params]);

  const handleAddToCart = (product: Product) => {
    setAddingToCart(product.id);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
    setTimeout(() => setAddingToCart(null), 1500);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading products...</p>
        </div>
      </div>
    );
  }

  // Category gradient backgrounds
  const categoryGradients: Record<string, string> = {
    antiques: 'from-amber-700 via-yellow-600 to-amber-800',
    souvenirs: 'from-blue-700 via-cyan-600 to-blue-800',
    pardis: 'from-purple-700 via-pink-600 to-purple-800',
    clothes: 'from-green-700 via-emerald-600 to-green-800',
    metals: 'from-slate-700 via-zinc-600 to-slate-800',
  };

  const gradient = categoryGradients[categoryName.toLowerCase()] || 'from-slate-700 via-blue-600 to-slate-800';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white page-transition">
      {/* Navigation Bar - Enhanced with glassmorphism */}
      <nav className={`bg-gradient-to-r ${gradient} text-white shadow-lg sticky top-0 z-40 backdrop-blur-xl`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <EgyptianLogo size={50} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {['Souvenirs', 'Antiques', 'Pardis', 'Clothes', 'Metals'].map((cat) => (
              <Link 
                key={cat} 
                href={`/products/${cat.toLowerCase()}`}
                className="hover:text-yellow-300 transition-colors hover:scale-105 transition-transform"
              >
                {cat}
              </Link>
            ))}
            <Link href="/contact" className="hover:text-yellow-300 transition-colors hover:scale-105 transition-transform">
              Contact
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowCart(!showCart)}
              className="flex items-center gap-2 hover:text-yellow-300 transition-colors hover:scale-110 transition-transform relative"
            >
              <ShoppingCart size={24} />
              <span className="text-sm font-bold hidden sm:inline">Cart</span>
            </button>

            <button
              onClick={() => setShowMenu(!showMenu)}
              className="md:hidden hover:text-yellow-300 transition-colors hover:scale-110 transition-transform"
            >
              {showMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Enhanced */}
        {showMenu && (
          <div className="md:hidden bg-white/10 backdrop-blur-md px-4 py-4 space-y-2 animate-fadeInUp">
            {['Souvenirs', 'Antiques', 'Pardis', 'Clothes', 'Metals'].map((cat) => (
              <Link 
                key={cat} 
                href={`/products/${cat.toLowerCase()}`}
                className="block py-2 hover:text-yellow-300 transition-colors hover:translate-x-2 transition-transform"
                onClick={() => setShowMenu(false)}
              >
                {cat}
              </Link>
            ))}
            <Link 
              href="/contact" 
              className="block py-2 hover:text-yellow-300 transition-colors hover:translate-x-2 transition-transform"
              onClick={() => setShowMenu(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </nav>

      {/* Page Header with Section Background - Enhanced */}
      <div
        className="relative text-white py-20 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url('${
            sectionBackgrounds[categoryName as keyof typeof sectionBackgrounds]?.image ||
            'https://images.unsplash.com/photo-1564622506902-86f8a8e01e15?w=1200&h=400&fit=crop'
          }')`,
        }}
      >
        {/* Animated overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 mb-6 hover:text-yellow-300 transition-colors hover:-translate-x-1 transition-transform animate-fadeIn"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-3 animate-fadeInUp">
            {formattedCategory}
          </h1>
          <p className="text-lg opacity-90 mb-2 animate-fadeInUp delay-100">
            Explore our complete collection of {formattedCategory.toLowerCase()} products
          </p>
          <p className="text-sm opacity-75 animate-fadeInUp delay-200">
            {products.length} product{products.length !== 1 ? 's' : ''} available
          </p>
        </div>
      </div>

      {/* Products Grid - Enhanced */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => {
              const isExternalImage = product.image.startsWith('http');
              const isAdding = addingToCart === product.id;
              
              return (
                <div
                  key={product.id}
                  className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-slate-100 dark:border-slate-700 hover:border-yellow-400/30 stagger-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative w-full h-56 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center overflow-hidden">
                    {/* Decorative gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {isExternalImage ? (
                      <>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://via.placeholder.com/300x300?text=Image+Not+Found';
                          }}
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-t-2xl" />
                      </>
                    ) : (
                      <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
                        {product.image}
                      </div>
                    )}
                    
                    {/* Category badge */}
                    <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-full shadow-md glass">
                      {product.category}
                    </div>
                    
                    {/* Featured badge */}
                    {product.featured && (
                      <div className="absolute top-3 left-3">
                        <span className="text-yellow-500 drop-shadow-lg animate-float">✨</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-yellow-500 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                        ${product.price}
                      </span>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                          isAdding
                            ? 'bg-green-500 text-white'
                            : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:from-yellow-300 hover:to-yellow-400 hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-500/30'
                        }`}
                      >
                        {isAdding ? 'Added!' : 'Add'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 animate-fadeInUp">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-4">
              No products found in this category.
            </p>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-400 transition-colors hover:translate-x-1 transition-transform"
            >
              <ArrowLeft size={20} />
              Go back to home
            </Link>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      <CartSidebar isOpen={showCart} onClose={() => setShowCart(false)} />

      {/* Footer - Enhanced */}
      <footer className="bg-slate-950 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4 hover:scale-110 transition-transform inline-block">
              <EgyptianLogo size={50} />
            </div>
            <p className="text-slate-400 text-sm">
              Authentic Egyptian treasures and souvenirs for your collection
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['Souvenirs', 'Antiques', 'Pardis', 'Clothes', 'Metals'].map((cat) => (
                <li key={cat}>
                  <Link 
                    href={`/products/${cat.toLowerCase()}`} 
                    className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Home</Link></li>
              <li><Link href="/contact" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Contact</Link></li>
              <li><Link href="/signin" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Sign In</Link></li>
              <li><Link href="/signup" className="hover:text-yellow-400 transition-colors hover:translate-x-1 inline-block">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-slate-400 text-sm space-y-1">
              <span className="block hover:text-yellow-400 transition-colors">📍 Cairo, Egypt</span>
              <span className="block hover:text-yellow-400 transition-colors">📞 +20 (123) 456-7890</span>
              <span className="block hover:text-yellow-400 transition-colors">📧 info@samartety.com</span>
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500 text-sm">
          <p>© 2025 Samartety. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

