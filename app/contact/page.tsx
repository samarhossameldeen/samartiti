'use client';

import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import EgyptianLogo from "../components/EgyptianLogo";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-900">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <EgyptianLogo size={50} />
            <span className="text-xl font-bold text-yellow-400">SAMARTETY</span>
          </Link>
          <div className="flex gap-2">
            <Link href="/signin">
              <button className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">
                Sign In
              </button>
            </Link>
            <Link href="/signup">
              <button className="px-6 py-2 bg-yellow-400 text-slate-900 font-bold rounded-full hover:bg-yellow-300">
                Sign Up
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* First Section - Title + Contact Info + Form */}
      <section className="pt-24 pb-20 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          {/* Title text first */}
          <div className="text-center mb-20">
            <EgyptianLogo size={80} />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-blue-400 bg-clip-text text-transparent mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">
              Connect with our curators
            </p>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We&apos;re here to help with your Egyptian artifact inquiries
            </p>
          </div>

          {/* Contact info + Form */}
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-400/30 rounded-xl flex items-center justify-center mt-1">
                    <Mail className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-1">Email</h3>
                    <p>info@samartety.com</p>
                    <p>support@samartety.com</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-400/30 rounded-xl flex items-center justify-center mt-1">
                    <Phone className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-1">Phone</h3>
                    <p>+20 123 456 7890</p>
                    <p>+20 987 654 3210</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-400/30 rounded-xl flex items-center justify-center mt-1">
                    <MapPin className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg mb-1">Address</h3>
                    <p>Cairo, Egypt</p>
                    <p>Near the Egyptian Museum</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/10">
                <h2 className="text-2xl font-bold text-white mb-6 text-center">
                  Send a Message
                </h2>
                {submitted && (
                  <div className="mb-6 p-4 bg-green-500/20 text-green-300 rounded-xl border border-green-500/30 text-center">
                    Thank you! We&apos;ll get back to you soon.
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-yellow-400 focus:outline-none transition-all"
                      placeholder="Tell us about your inquiry..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 py-4 rounded-xl font-bold text-lg hover:from-yellow-300 hover:to-yellow-400 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay Connected
          </h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Subscribe for updates on new artifacts and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:border-yellow-400"
            />
            <button className="px-8 py-4 bg-yellow-400 text-slate-900 font-bold rounded-full hover:bg-yellow-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <EgyptianLogo size={40} />
              <p className="text-slate-400 text-sm mt-4">
                Curators of Ancient Egyptian Heritage and Timeless Treasures
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/products/antiques" className="hover:text-yellow-400">Antiques</Link></li>
                <li><Link href="/products/souvenirs" className="hover:text-yellow-400">Souvenirs</Link></li>
                <li><Link href="/products/pardis" className="hover:text-yellow-400">Jewelry</Link></li>
                <li><Link href="/products/clothes" className="hover:text-yellow-400">Clothes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/contact" className="hover:text-yellow-400">Contact</Link></li>
                <li><Link href="/signin" className="hover:text-yellow-400">Sign In</Link></li>
                <li><Link href="/signup" className="hover:text-yellow-400">Sign Up</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>📍 Cairo, Egypt</li>
                <li>📞 +20 (123) 456-7890</li>
                <li>📧 info@samartety.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="text-slate-500 text-sm">© 2025 Samartety. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

