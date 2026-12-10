'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "../lib/cartContext";
import { CreditCard, Shield, CheckCircle } from 'lucide-react';
import { ModernNav, Newsletter, Footer } from "../components/NavAndFooter";

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (items.length === 0 && !orderComplete) {
        window.location.href = '/';
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [items, orderComplete]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <ModernNav />
        <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur rounded-2xl shadow-2xl p-8 max-w-md w-full text-center border border-white/10">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/30">
            <CheckCircle size={40} className="text-green-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">
            Order Confirmed!
          </h1>
          <p className="text-slate-300 mb-6">
            Thank you for your purchase! Your order has been placed successfully.
          </p>
          <p className="text-sm text-slate-400 mb-8">
            Order confirmation sent to {formData.email}
          </p>
          <Link href="/">
            <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-slate-900 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-yellow-500/40 hover:-translate-y-1">
              Continue Shopping
            </button>
          </Link>
        </div>
        <Newsletter />
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <ModernNav />
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400 mx-auto mb-4"></div>
          <p className="text-slate-300">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-900">
      <ModernNav />
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 h-fit shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-3 border-b border-white/10">
                    <div>
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-sm text-slate-400">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-yellow-400">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/10">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-2xl font-bold text-yellow-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Form */}
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 shadow-2xl">
              <form onSubmit={handleSubmit}>
              <h2 className="text-xl font-bold text-white mb-6">Shipping & Payment</h2>

              <div className="mb-6">
                <h3 className="font-semibold text-white mb-4">Shipping Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone *"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address *"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City *"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="text"
                    name="country"
                    placeholder="Country *"
                    required
                    value={formData.country}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <CreditCard size={20} className="text-yellow-400" />
                  <h3 className="font-semibold text-white">Payment Details</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card Number"
                    required
                    maxLength={19}
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="text"
                    name="expiryDate"
                    placeholder="MM/YY"
                    required
                    maxLength={5}
                    value={formData.expiryDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    required
                    maxLength={4}
                    value={formData.cvv}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-md"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                <Shield size={16} className="text-green-400" />
                <span>Your payment information is secure and encrypted</span>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-300 hover:to-yellow-400 text-slate-900 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-yellow-500/40 hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-slate-900"></div>
                    Processing...
                  </>
                ) : (
                  `Pay Securely $${totalPrice.toFixed(2)}`
                )}
              </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
}

