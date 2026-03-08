'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/app/lib/cartContext';
import { getProductById } from '@/app/lib/products';
import { ArrowLeft, ShoppingCart, Share2, Check, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  featured?: boolean;
}

export default function ProductDetail() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      const resolvedParams = await params;
      const productId = parseInt(resolvedParams.productId as string);
      const foundProduct = getProductById(productId);
      setProduct(foundProduct || null);
      setLoading(false);
    };
    
    if (params) {
      loadProduct();
    }
  }, [params]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center animate-fadeInUp">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Product not found
          </h1>
          <Link href="/">
            <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 px-6 py-3 rounded-full font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all hover:-translate-y-1">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  // Generate gradient based on product id
  const gradients = [
    'from-blue-400 to-blue-600',
    'from-yellow-400 to-amber-500',
    'from-purple-400 to-pink-500',
    'from-green-400 to-teal-500',
    'from-red-400 to-orange-500',
  ];
  const gradient = gradients[product.id % gradients.length];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 page-transition">
      {/* Navigation */}
      <nav className="bg-slate-900/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/">
            <button className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors hover:-translate-x-1 transition-transform">
              <ArrowLeft size={20} />
              Back to Home
            </button>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Product Image - Enhanced with animations */}
          <div className="animate-fadeInLeft">
            <div className={`relative aspect-square bg-gradient-to-br ${gradient} rounded-3xl overflow-hidden shadow-2xl hover:shadow-yellow-500/20 transition-shadow duration-500`}>
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
              <div className="absolute bottom-4 left-4 w-32 h-32 bg-white/10 rounded-full blur-xl" />
              
              {product.image.startsWith('http') ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://via.placeholder.com/400x400?text=Image+Not+Found';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-9xl animate-float">{product.image}</span>
                </div>
              )}
              
              {/* Featured badge */}
              {product.featured && (
                <div className="absolute top-4 left-4 px-4 py-2 bg-yellow-400/90 text-slate-900 text-sm font-bold rounded-full animate-fadeIn">
                  ✨ Featured
                </div>
              )}
            </div>
          </div>

          {/* Product Info - Enhanced */}
          <div className="space-y-6 animate-fadeInRight">
            <div>
              <Link href={`/products/${product.category.toLowerCase()}`}>
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 text-yellow-600 dark:text-yellow-400 rounded-full font-semibold hover:from-yellow-400/30 hover:to-yellow-500/30 transition-all cursor-pointer glass hover:scale-105">
                  {product.category}
                </span>
              </Link>
            </div>

            <h1 className="text-5xl font-bold text-slate-900 dark:text-white animate-fadeInUp">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star 
                  key={star} 
                  size={20} 
                  className={`${star <= 4 ? 'text-yellow-400' : 'text-slate-300'} fill-current`}
                />
              ))}
              <span className="text-slate-500 ml-2">(4.9/5)</span>
            </div>

            <div className="pt-4 border-y border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Price</p>
              <p className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                ${product.price}
              </p>
            </div>

            <div className="animate-fadeInUp delay-100">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Description
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-3 animate-fadeInUp delay-200">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Details</h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-yellow-500">✓</span>
                  <span>Authentic Egyptian craftsmanship</span>
                </li>
                <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-yellow-500">✓</span>
                  <span>Premium quality materials</span>
                </li>
                <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-yellow-500">✓</span>
                  <span>Unique and collectible</span>
                </li>
                <li className="flex items-center gap-3 hover:translate-x-2 transition-transform">
                  <span className="text-yellow-500">✓</span>
                  <span>Perfect gift for history lovers</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 animate-fadeInUp delay-300">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                  addedToCart 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 hover:from-yellow-300 hover:to-yellow-400 hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-500/30'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={24} />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={24} />
                    Add to Cart
                  </>
                )}
              </button>
              <button className="px-6 py-4 border-2 border-slate-300 dark:border-slate-600 rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 flex items-center justify-center gap-2 text-slate-900 dark:text-white hover:scale-105">
                <Share2 size={20} />
              </button>
            </div>

            {/* Stock status */}
            <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded-r-lg animate-fadeInUp delay-400">
              <p className="text-green-800 dark:text-green-200 font-semibold flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                In Stock - Ready to Ship
              </p>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-700 animate-fadeInUp">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
            More from {product.category}
          </h2>
          <Link href={`/products/${product.category.toLowerCase()}`}>
            <button className="bg-gradient-to-r from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-700 text-white px-8 py-3 rounded-full font-semibold hover:from-slate-800 hover:to-slate-700 transition-all hover:-translate-y-1 hover:shadow-lg">
              Browse All {product.category}
            </button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 mb-2">
            © 2025 Samartety. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm">
            Authentic Egyptian treasures since 2025
          </p>
        </div>
      </footer>
    </div>
  );
}

