'use client';

import { ArrowRight, Shield, Truck, Star } from 'lucide-react';
import Link from 'next/link';
import EgyptianLogo from './EgyptianLogo';
import { useEffect, useState } from 'react';

export default function HeaderBanner() {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          transition: 'transform 0.3s ease-out'
        }}
      >
        {/* Geometric Patterns */}
        <div 
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" 
          style={{ animationDuration: '4s' }}
        />
        <div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" 
          style={{ animationDelay: '1s', animationDuration: '5s' }}
        />
        
        {/* Additional animated orbs */}
        <div 
          className="absolute top-1/3 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '2s', animationDuration: '6s' }}
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} 
        />
        
        {/* Floating decorative elements */}
        <div className="absolute top-40 right-20 opacity-20 animate-float">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path d="M30 5L35 25H55L39 37L44 57L30 45L16 57L21 37L5 25H25L30 5Z" fill="#d4a853"/>
          </svg>
        </div>
        <div className="absolute bottom-40 left-20 opacity-20 animate-float" style={{ animationDelay: '1s' }}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" stroke="#26619c" strokeWidth="2" fill="none"/>
            <circle cx="20" cy="20" r="12" stroke="#26619c" strokeWidth="1" fill="none"/>
            <circle cx="20" cy="20" r="6" fill="#26619c"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Logo in Hero - Fade In */}
            <div className="animate-fadeIn">
              <EgyptianLogo size={80} />
            </div>

            {/* Brand Name */}
            <div className="animate-fadeInUp delay-100">
              <h2 className="text-2xl md:text-3xl font-bold text-yellow-400 tracking-wider uppercase" style={{ fontFamily: 'var(--font-cinzel)' }}>
                SAMARTETY
              </h2>
              <p className="text-slate-400 text-sm mt-1 tracking-widest uppercase">Egyptian Artifacts & Treasures</p>
            </div>

            {/* Main Heading - Staggered animation */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              <span className="animate-fadeInUp inline-block">Discover the{' '}</span>
              <br />
              <span className="animate-fadeInUp inline-block delay-100 bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                Ancient
              </span>{' '}
              <br />
              <span className="animate-fadeInUp inline-block delay-200">Egyptian Treasures</span>
            </h1>

            {/* Subtitle - Fade In */}
            <p className="animate-fadeInUp delay-300 text-xl text-slate-400 max-w-lg leading-relaxed">
              Curated collection of authentic handcrafted artifacts, statues, and souvenirs from the golden age of Egypt.
            </p>

            {/* CTA Buttons - Slide Up */}
            <div className="animate-fadeInUp delay-400 flex flex-wrap gap-4">
              <Link href="/products/all">
                <button className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-bold rounded-full hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 hover:-translate-y-1 btn-pulse shine-effect">
                  Explore Collection
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/contact">
                <button className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 backdrop-blur-sm glass hover-glow">
                  Contact Us
                </button>
              </Link>
            </div>

            {/* Trust Badges - Fade In */}
            <div className="animate-fadeInUp delay-500 flex flex-wrap items-center gap-8 pt-4">
              <div className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-colors">
                <Shield className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">Authenticity Guaranteed</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-colors">
                <Truck className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">Worldwide Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 hover:text-yellow-400 transition-colors">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-sm">4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Right Content - Image Placeholders Grid with parallax */}
          <div 
            className="relative"
            style={{
              transform: `translate(${mousePosition.x * -0.5}px, ${mousePosition.y * -0.5}px)`,
              transition: 'transform 0.2s ease-out'
            }}
          >
            {/* Main Image Placeholder */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800 border border-white/10 shadow-2xl animate-scaleIn">
              {/* Placeholder Image - Replace with actual image */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800/50">
                <div className="w-24 h-24 mb-4 rounded-full bg-slate-700 flex items-center justify-center animate-float">
                  <span className="text-4xl">🏺</span>
                </div>
                <p className="text-slate-400 text-center px-4">
                  Add your hero image here<br />
                  <span className="text-sm text-slate-500">Recommended: 800x1000px</span>
                </p>
              </div>
              
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 glass animate-fadeInUp delay-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yellow-400/20 flex items-center justify-center animate-float">
                    <span className="text-2xl">👑</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold">Nefertiti Collection</p>
                    <p className="text-slate-400 text-sm">Handcrafted statues</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Small Floating Image Placeholders - with hover effects */}
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-500/20 border border-yellow-400/20 flex items-center justify-center shadow-xl hover:scale-110 hover:shadow-yellow-500/30 transition-all duration-300 animate-float">
              <span className="text-3xl">🦁</span>
            </div>
            
            <div className="absolute -bottom-4 -left-4 w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/20 flex items-center justify-center shadow-xl hover:scale-110 hover:shadow-blue-500/30 transition-all duration-300 animate-float" style={{ animationDelay: '0.5s' }}>
              <span className="text-2xl">✨</span>
            </div>
            
            {/* Additional decorative element */}
            <div className="absolute top-1/2 -left-8 w-16 h-16 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/20 flex items-center justify-center animate-float" style={{ animationDelay: '1.5s' }}>
              <span className="text-xl">🌟</span>
            </div>
          </div>
        </div>

        {/* Feature Cards Section - Staggered animation */}
        <div className="mt-24">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm glass hover-lift cursor-pointer stagger-item">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">📜</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Ancient Manuscripts</h3>
              <p className="text-slate-400">Authentic papyrus reproductions with hieroglyphic text</p>
            </div>

            {/* Feature 2 */}
            <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm glass hover-lift cursor-pointer stagger-item" style={{ animationDelay: '0.1s' }}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">🦅</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">God Statues</h3>
              <p className="text-slate-400">Handcrafted statues of Horus, Anubis, and Egyptian deities</p>
            </div>

            {/* Feature 3 */}
            <div className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm glass hover-lift cursor-pointer stagger-item" style={{ animationDelay: '0.2s' }}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-yellow-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Jewelry & Amulets</h3>
              <p className="text-slate-400">Ankh pendants, scarab amulets, and protective jewelry</p>
            </div>
          </div>
        </div>

        {/* Image Gallery Placeholders */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white animate-fadeInLeft">Featured Collections</h2>
            <Link href="/products/all" className="text-yellow-400 hover:text-yellow-300 font-medium flex items-center gap-2 hover:translate-x-1 transition-transform">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: '👑', label: 'Royal Collection' },
              { emoji: '🏺', label: 'Pottery' },
              { emoji: '🦁', label: 'Statues' },
              { emoji: '✨', label: 'Amulets' }
            ].map((item, index) => (
              <div 
                key={index}
                className="aspect-square rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 border border-white/10 overflow-hidden group cursor-pointer hover:border-yellow-400/50 transition-all duration-300 hover-lift stagger-item"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800/50 group-hover:bg-slate-700/50 transition-colors">
                  <span className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
                  <span className="text-slate-500 text-sm group-hover:text-yellow-400 transition-colors">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900 to-transparent" />
    </div>
  );
}

