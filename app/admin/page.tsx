'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Upload, Search } from 'lucide-react';
import { products, type Product } from '@/app/lib/products';
import { sectionBackgrounds, type sectionBackgroundsType } from '@/app/lib/sections';
import EgyptianLogo from '@/app/components/EgyptianLogo';

export default function AdminPanel() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<'products' | 'sections'>('products');
  const [editableItems, setEditableItems] = useState<Product[]>([]);
  const [sectionData, setSectionData] = useState<sectionBackgroundsType | null>(null);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingSection, setEditingSection] = useState<keyof sectionBackgroundsType | null>(null);
  const [productForm, setProductForm] = useState<{ name: string; description: string; price: number; imageUrl: string; category: '' | 'Antiques' | 'Souvenirs' | 'Pardis' | 'Clothes' | 'Metals' }>({ name: '', description: '', price: 0, imageUrl: '', category: '' });
  const [sectionForm, setSectionForm] = useState({ image: '', title: '', subtitle: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
    setEditableItems(products);
    setSectionData(sectionBackgrounds);
  }, []);

  if (!isMounted) {
    return null;
  }

  const ADMIN_PASSWORD = 'samartety2025';

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword('');
    } else {
      alert('Invalid password');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isProduct: boolean = true) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target?.result as string;
        if (isProduct) {
          setProductForm({ ...productForm, imageUrl: imageData });
        } else {
          setSectionForm({ ...sectionForm, image: imageData });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditProduct = (id: number) => {
    const product = editableItems.find((p) => p.id === id);
    if (product) {
      setEditingId(id);
      setProductForm({
        name: product.name,
        description: product.description,
        price: product.price,
        imageUrl: product.image,
        category: product.category as '' | 'Antiques' | 'Souvenirs' | 'Pardis' | 'Clothes' | 'Metals',
      });
    }
  };

  const handleSaveProduct = (id: number) => {
    setEditableItems(
      editableItems.map((p) =>
        p.id === id
          ? { ...p, name: productForm.name, description: productForm.description, price: productForm.price, image: productForm.imageUrl, category: productForm.category as Product['category'] }
          : p
      )
    );
    setEditingId(null);
    alert('Product updated successfully!');
  };

  const handleEditSection = (section: keyof sectionBackgroundsType) => {
    if (!sectionData) return;
    setEditingSection(section);
    setSectionForm({
      image: sectionData[section].image,
      title: sectionData[section].title,
      subtitle: sectionData[section].subtitle,
    });
  };

  const handleSaveSection = (section: keyof sectionBackgroundsType) => {
    if (!sectionData) return;
    setSectionData({
      ...sectionData,
      [section]: { image: sectionForm.image, title: sectionForm.title, subtitle: sectionForm.subtitle },
    });
    setEditingSection(null);
    alert('Section background updated!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 max-w-md w-full border border-white/20 animate-scaleIn">
          <div className="flex justify-center mb-6">
            <div className="hover:scale-110 transition-transform duration-300">
              <EgyptianLogo size={50} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 text-center">
            Admin Panel
          </h1>
          <p className="text-slate-400 text-center mb-6">Manage your website</p>
          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="Enter admin password"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-yellow-400 text-white placeholder-slate-400 glass transition-all"
            />
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 py-3 rounded-xl font-bold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-yellow-500/30"
            >
              Login
            </button>
            <Link href="/">
              <button className="w-full bg-white/10 text-white py-3 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20">
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 page-transition">
      <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="hover:scale-110 transition-transform duration-300">
              <EgyptianLogo size={50} />
            </div>
            <span className="font-bold text-lg">Admin Panel</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all duration-300 hover:scale-105"
            >
              Logout
            </button>
            <Link href="/">
              <button className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg hover:bg-yellow-500/30 transition-all duration-300 hover:scale-105">
                Home
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 font-semibold transition-all duration-300 ${
              activeTab === 'products'
                ? 'text-yellow-600 dark:text-yellow-400 border-b-4 border-yellow-500'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            📦 Products ({editableItems.length})
          </button>
          <button
            onClick={() => setActiveTab('sections')}
            className={`px-6 py-3 font-semibold transition-all duration-300 ${
              activeTab === 'sections'
                ? 'text-yellow-600 dark:text-yellow-400 border-b-4 border-yellow-500'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            🖼️ Sections
          </button>
        </div>

        {activeTab === 'products' && (
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6 animate-fadeInUp">
              Manage Products
            </h2>
            
            <div className="mb-8 space-y-4">
              <div className="flex gap-4 flex-col md:flex-row">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-yellow-400 dark:bg-slate-800 dark:text-white transition-all"
                  />
                </div>
                <select
                  value={selectedCategory || ''}
                  onChange={(e) => setSelectedCategory(e.target.value || null)}
                  className="px-4 py-3 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-yellow-400 dark:bg-slate-800 dark:text-white transition-all"
                >
                  <option value="">All Categories</option>
                  <option value="Antiques">Antiques</option>
                  <option value="Souvenirs">Souvenirs</option>
                  <option value="Pardis">Pardis (Jewelry)</option>
                  <option value="Clothes">Clothes</option>
                  <option value="Metals">Metals</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {editableItems
                .filter((product) => {
                  const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    product.description.toLowerCase().includes(searchQuery.toLowerCase());
                  const matchesCategory = !selectedCategory || product.category === selectedCategory;
                  return matchesSearch && matchesCategory;
                })
                .map((product, index) => (
                  <div 
                    key={product.id} 
                    className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 stagger-item"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="w-full h-48 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center overflow-hidden relative group">
                      {editingId === product.id ? (
                        <div className="w-full h-full relative">
                          <img
                            src={productForm.imageUrl}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                'https://via.placeholder.com/300x300?text=Upload+Image';
                            }}
                          />
                          <label className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer hover:bg-black/70 transition-colors">
                            <div className="text-center">
                              <Upload className="w-8 h-8 text-white mx-auto mb-2" />
                              <span className="text-white text-sm">Click to upload</span>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, true)}
                              className="hidden"
                            />
                          </label>
                        </div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://via.placeholder.com/300x300?text=Image+Not+Found';
                          }}
                        />
                      )}
                    </div>
                    <div className="p-6 bg-white dark:bg-slate-800">
                      {editingId === product.id ? (
                        <div className="space-y-4">
                          <input
                            type="text"
                            value={productForm.name}
                            onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-yellow-400 dark:bg-slate-700 dark:text-white"
                            placeholder="Product name"
                          />
                          <textarea
                            value={productForm.description}
                            onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                            rows={3}
                            className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-yellow-400 dark:bg-slate-700 dark:text-white"
                            placeholder="Description"
                          />
                          <input
                            type="number"
                            step="0.01"
                            value={productForm.price}
                            onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) })}
                            className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-yellow-400 dark:bg-slate-700 dark:text-white"
                            placeholder="Price"
                          />
                          <select
                            value={productForm.category}
                            onChange={(e) => setProductForm({ ...productForm, category: e.target.value as '' | 'Antiques' | 'Souvenirs' | 'Pardis' | 'Clothes' | 'Metals' })}
                            className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-yellow-400 dark:bg-slate-700 dark:text-white"
                          >
                            <option value="">Select Category</option>
                            <option value="Antiques">Antiques</option>
                            <option value="Souvenirs">Souvenirs</option>
                            <option value="Pardis">Pardis (Jewelry)</option>
                            <option value="Clothes">Clothes</option>
                            <option value="Metals">Metals</option>
                          </select>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSaveProduct(product.id)}
                              className="flex-1 bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="flex-1 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-white py-2 rounded-lg font-semibold hover:bg-slate-300 dark:hover:bg-slate-500 transition-all duration-300"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="mb-3 pb-3 border-b border-slate-100 dark:border-slate-700">
                            <div className="flex items-center justify-between">
                              <p className="text-xs text-slate-500 font-semibold">ID: {product.id}</p>
                              <p className="text-sm font-semibold bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-3 py-1 rounded-full">
                                {product.category}
                              </p>
                            </div>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">
                            {product.name}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <p className="text-xl font-bold text-yellow-500">${product.price.toFixed(2)}</p>
                            <button
                              onClick={() => handleEditProduct(product.id)}
                              className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-semibold hover:bg-yellow-500 dark:hover:bg-yellow-500 transition-all duration-300 hover:scale-105"
                            >
                              Edit
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === 'sections' && sectionData && (
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 animate-fadeInUp">
              Section Backgrounds
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8 animate-fadeInUp delay-100">
              Upload Egyptian photos for your home page and category sections
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(sectionData).map(([key, section], index) => (
                <div 
                  key={key} 
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 stagger-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-full h-48 bg-slate-200 dark:bg-slate-700 overflow-hidden relative group">
                    <img
                      src={section.image}
                      alt={key}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://via.placeholder.com/400x200?text=No+Image';
                      }}
                    />
                    {editingSection === key && (
                      <label className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer hover:bg-black/70 transition-colors">
                        <div className="text-center">
                          <Upload className="w-10 h-10 text-white mx-auto mb-2" />
                          <span className="text-white text-sm">Click to upload</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, false)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                  <div className="p-6 bg-white dark:bg-slate-800">
                    {editingSection === key ? (
                      <div className="space-y-4">
                        <input
                          type="text"
                          value={sectionForm.title}
                          onChange={(e) => setSectionForm({ ...sectionForm, title: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-yellow-400 dark:bg-slate-700 dark:text-white"
                          placeholder="Section title"
                        />
                        <textarea
                          value={sectionForm.subtitle}
                          onChange={(e) => setSectionForm({ ...sectionForm, subtitle: e.target.value })}
                          rows={2}
                          className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:border-yellow-400 dark:bg-slate-700 dark:text-white"
                          placeholder="Subtitle"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleSaveSection(key as keyof sectionBackgroundsType)}
                            className="flex-1 bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingSection(null)}
                            className="flex-1 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-white py-2 rounded-lg font-semibold hover:bg-slate-300 dark:hover:bg-slate-500 transition-all duration-300"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 capitalize">
                          {key} Section
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                          {section.title}
                        </p>
                        <button
                          onClick={() => handleEditSection(key as keyof sectionBackgroundsType)}
                          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 py-2 rounded-lg font-semibold hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                        >
                          <Upload size={18} /> Edit Background
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

