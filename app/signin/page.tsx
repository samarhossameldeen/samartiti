'use client';

import { useState } from "react";
import Link from "next/link";
import { ModernNav, Newsletter, Footer } from "../components/NavAndFooter";
import EgyptianLogo from "../components/EgyptianLogo";

export default function SignIn() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Sign in successful! Welcome back to Samartety.');
    setFormData({ email: '', password: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-900">
      <ModernNav />
      <main className="pt-24 pb-20">
        <div className="max-w-md mx-auto px-4">
          <div className="text-center mb-12">
            <EgyptianLogo size={80} />
            <h1 className="text-4xl font-bold text-white mb-4 mt-4">Sign In</h1>
            <p className="text-slate-400 text-lg">Welcome back to Samartety</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10 shadow-2xl">
            {message && (
              <div className="mb-6 p-4 bg-green-500/20 text-green-300 rounded-xl border border-green-500/30">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-slate-300 font-medium mb-3">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-lg"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-3">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all shadow-lg"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 py-4 rounded-xl font-bold text-lg hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-lg hover:shadow-yellow-500/40 hover:-translate-y-1"
              >
                Sign In
              </button>
            </form>

            <p className="mt-6 text-center text-slate-400">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-yellow-400 hover:text-yellow-300 font-semibold">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
}

