'use client';

import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Search,
  Heart,
  Star,
  ChevronDown,
  User,
  Menu,
  X,
  SlidersHorizontal,
  Truck,
  ShieldCheck,
  RefreshCw,
  Headphones,
  Zap,
  Eye,
  Check,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  Tag,
  Percent,
  Sparkles,
  Flame,
  Award,
  ShoppingCart,
  Trash2,
  Share2,
  Login,
  UserPlus,
  Zap as ZapIcon,
  CheckCircle
} from 'lucide-react';

import { signUpUser, signInUser } from '@/app/signup/signup';

// Sample product dataset with high quality Unsplash imagery
const PRODUCTS = [
  {
    id: 1,
    name: 'Aura SoundPro Wireless Headphones',
    category: 'Electronics',
    price: 199.99,
    oldPrice: 249.99,
    rating: 4.8,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    badgeColor: 'bg-amber-500',
    isNew: false,
    description: 'Active Noise Cancellation with 40-hour battery life and spatial audio capability for immersive listening.'
  },
  {
    id: 2,
    name: 'Minimalist Chrono Steel Watch',
    category: 'Accessories',
    price: 149.50,
    oldPrice: 189.00,
    rating: 4.9,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    badge: 'Hot Deal',
    badgeColor: 'bg-rose-500',
    isNew: true,
    description: 'Crafted with sapphire glass and surgical grade stainless steel. Water-resistant up to 50 meters.'
  },
  {
    id: 3,
    name: 'Smart Fitness Watch Series 5',
    category: 'Electronics',
    price: 279.00,
    oldPrice: 320.00,
    rating: 4.7,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular',
    badgeColor: 'bg-indigo-500',
    isNew: false,
    description: 'Comprehensive health monitoring including ECG, SpO2, sleep tracking, and built-in GPS.'
  },
  {
    id: 4,
    name: 'Ergonomic Leather Desk Chair',
    category: 'Home & Office',
    price: 349.99,
    oldPrice: 429.99,
    rating: 4.6,
    reviews: 65,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
    badgeColor: 'bg-emerald-500',
    isNew: false,
    description: 'Premium top-grain leather with lumbar support and multi-angle recline for maximum comfort.'
  },
  {
    id: 5,
    name: '4K Ultra Cinema Smart Camera',
    category: 'Electronics',
    price: 899.00,
    oldPrice: 999.00,
    rating: 4.9,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
    badge: 'Limited Stock',
    badgeColor: 'bg-purple-500',
    isNew: true,
    description: 'Professional grade sensor supporting 4K 120fps video recording with optical stabilization.'
  },
  {
    id: 6,
    name: 'Urban Explorer Waterproof Backpack',
    category: 'Fashion',
    price: 89.99,
    oldPrice: 119.99,
    rating: 4.8,
    reviews: 178,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    badge: 'Top Rated',
    badgeColor: 'bg-blue-500',
    isNew: false,
    description: 'Spacious 30L capacity with padded 16-inch laptop compartment and anti-theft hidden pockets.'
  },
  {
    id: 7,
    name: 'Acoustic Portable Bluetooth Speaker',
    category: 'Electronics',
    price: 119.00,
    oldPrice: 149.00,
    rating: 4.5,
    reviews: 116,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    badgeColor: 'bg-cyan-500',
    isNew: true,
    description: '360-degree punchy bass response, IP67 dust/waterproof with 24 hours of uninterrupted playback.'
  },
  {
    id: 8,
    name: 'Classic Polarized Aviator Sunglasses',
    category: 'Accessories',
    price: 79.50,
    oldPrice: 99.00,
    rating: 4.7,
    reviews: 153,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending',
    badgeColor: 'bg-pink-500',
    isNew: false,
    description: '100% UV400 protection with lightweight titanium alloy frame and scratch-resistant lenses.'
  }
];

export default function LandingPage() {
  // Navigation active dropdown tracking (desktop hover/click)
  const [activeDropdown, setActiveDropdown] = useState(null);
   
  // Mobile menu open state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [activeCurrencyDropdown, setActiveCurrencyDropdown] = useState(false);
  const [activeUserDropdown, setActiveUserDropdown] = useState(false);

// Auth popup state
  const [authPopupOpen, setAuthPopupOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' or 'signup'
  
  // Auth form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  // Newsletter email state
  const [newsletterEmail, setNewsletterEmail] = useState('');

// Add to cart handler
  const addToCart = (product, e) => {
    if (e) e.stopPropagation();
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to cart!`);
  };

  // Toggle wishlist handler
  const toggleWishlist = (productId, e) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Added to wishlist!');
        return [...prev, productId];
      }
    });
  };

    const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      showToast('Subscribed to newsletter!');
      setNewsletterEmail('');
    }
  };

// Remove from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

// Cart total price
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

// Auth functions (mock implementations)
  const signInUser = async (credentials) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock successful login for demo@test.com / password
        if (credentials.email === 'demo@test.com' && credentials.password === 'password') {
          const user = { id: 1, name: 'Demo User', email: 'demo@test.com' };
          resolve({ success: true, user });
        } else {
          resolve({ success: false, error: 'Invalid email or password' });
        }
      }, 1000);
    });
  };

  const signUpUser = async (userData) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock user already exists
        if (userData.email === 'demo@test.com') {
          resolve({ success: false, error: 'User already exists with this email' });
        } else if (!userData.email || !userData.password || !userData.name) {
          resolve({ success: false, error: 'Please fill in all fields' });
        } else {
          const user = { id: Date.now(), name: userData.name, email: userData.email };
          resolve({ success: true, user });
        }
      }, 1500);
    });
  };

  // Auth handler functions
  const handleSignIn = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccess('');
    
    try {
      const result = await signInUser({ email, password });
      if (result.success) {
        setCurrentUser(result.user);
        setAuthSuccess('Signed in successfully!');
        setAuthPopupOpen(false);
        // Clear form
        setEmail('');
        setPassword('');
      } else {
        setAuthError(result.error);
      }
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccess('');
    
    try {
      const result = await signUpUser({ email, password, name });
      if (result.success) {
        setAuthSuccess('Account created successfully! Please sign in.');
        setAuthMode('signin');
        // Clear form
        setEmail('');
        setPassword('');
        setName('');
      } else {
        setAuthError(result.error);
      }
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    // Simulate Google sign-in
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setAuthSuccess('Google sign-in successful!');
      setCurrentUser({ id: 2, name: 'Google User', email: 'google@example.com' });
      setAuthPopupOpen(false);
    }, 1500);
  };

  const handleForgotPassword = () => {
    setAuthSuccess('Password reset instructions have been sent to your email.');
    setTimeout(() => {
      setAuthSuccess('');
    }, 3000);
  };

  // Toast notification helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

// Filter & Sort Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return a.id - b.id; // featured / default
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-500 selection:text-white relative">
      
       {/* Toast Notification */}
       {toastMessage && (
         <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce border border-slate-700">
           <Sparkles className="w-5 h-5 text-amber-400" />
           <span className="text-sm font-medium">{toastMessage}</span>
         </div>
       )}

        {/* TOP ANNOUNCEMENT BAR */}
        <div className="bg-gradient-to-r from-indigo-900 via-indigo-700 to-purple-800 text-white text-xs font-medium py-2 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>FLASH SALE: Extra 20% OFF with code <strong className="underline decoration-amber-400">AURA20</strong></span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-indigo-100">
              <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> Free Shipping over $50</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5" /> 2-Year Warranty</span>
              <span className="flex items-center gap-1.5"><Headphones className="w-3.5 h-3.5" /> 24/7 Support</span>

              {/* Currency Selector Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setActiveCurrencyDropdown(!activeCurrencyDropdown)}
                  className="flex items-center gap-1 hover:text-white transition-colors py-1"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{selectedCurrency}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {activeCurrencyDropdown && (
                  <div
                    className="absolute right-0 mt-1 w-28 bg-white text-slate-800 rounded-lg shadow-xl border border-slate-100 py-1 z-50 text-xs"
                    onMouseLeave={() => setActiveCurrencyDropdown(false)}
                  >
                    {['USD ($)', 'EUR (€)', 'GBP (£)', 'CAD ($)'].map((curr) => (
                      <button
                        key={curr}
                        onClick={() => {
                          setSelectedCurrency(curr.split(' ')[0]);
                          setActiveCurrencyDropdown(false);
                        }}
                        className="w-full text-left px-3 py-1.5 hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center justify-between"
                      >
                        <span>{curr}</span>
                        {selectedCurrency === curr.split(' ')[0] && <Check className="w-3 h-3 text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* HEADER & MAIN NAVBAR */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Main Top Row */}
            <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">

              {/* Logo */}
              <a href="#" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform">
                  A
                </div>
                <div>
                  <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-900 bg-clip-text text-transparent">
                    AURA
                  </span>
                  <span className="text-xs block font-bold text-indigo-600 tracking-widest uppercase -mt-1">
                    Commerce
                  </span>
                </div>
              </a>

              {/* Search Bar with Category Selector Dropdown */}
              <div className="hidden md:flex flex-1 max-w-2xl items-center relative">
                <div className="relative flex items-center w-full rounded-2xl bg-slate-100 border border-slate-200 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100 transition-all">

                  {/* Search Category Dropdown */}
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-slate-200/60 text-slate-700 text-xs font-semibold px-3 py-3 rounded-l-2xl border-r border-slate-200 focus:outline-none cursor-pointer hover:bg-slate-200"
                  >
                    <option value="All">All Categories</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Home & Office">Home & Office</option>
                  </select>

                  <Search className="w-5 h-5 text-slate-400 ml-3" />
                  <input
                    type="text"
                    placeholder="Search for headphones, smart watches, chairs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-2.5 px-3 bg-transparent text-sm text-slate-800 focus:outline-none placeholder:text-slate-400"
                  />

                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="p-1 mr-2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* User Controls (Wishlist, Cart, Account) */}
              <div className="flex items-center gap-3 sm:gap-5">

                {/* User Account Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setActiveUserDropdown(!activeUserDropdown)}
                    className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors flex items-center gap-1.5"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden xl:inline text-xs font-semibold">{currentUser ? currentUser.name : 'Account'}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden xl:inline" />
                  </button>

                  {activeUserDropdown && (
                    <div
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2"
                      onMouseLeave={() => setActiveUserDropdown(false)}
                    >
                      {currentUser ? (
                        <>
                          <div className="px-4 py-3 border-b border-slate-100">
                            <p className="text-xs text-slate-500">Welcome back,</p>
                            <p className="text-sm font-bold text-slate-800">{currentUser.name}</p>
                          </div>
                          <div className="py-1 text-sm text-slate-700">
                            <a href="#" className="block px-4 py-2 hover:bg-indigo-50 hover:text-indigo-600">My Profile</a>
                            <a href="#" className="block px-4 py-2 hover:bg-indigo-50 hover:text-indigo-600">My Orders & Tracking</a>
                            <a href="#" className="block px-4 py-2 hover:bg-indigo-50 hover:text-indigo-600">Wishlist Saved Items</a>
                            <a href="#" className="block px-4 py-2 hover:bg-indigo-50 hover:text-indigo-600">Account Settings</a>
                          </div>
                          <div className="border-t border-slate-100 pt-1">
                            <button
                              onClick={() => {
                                setCurrentUser(null);
                                setActiveUserDropdown(false);
                              }}
                              className="block px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 font-medium"
                            >
                              Sign Out
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="px-4 py-3 border-b border-slate-100">
                            <p className="text-xs text-slate-500">Welcome back,</p>
                            <p className="text-sm font-bold text-slate-800">Sign in to continue</p>
                          </div>
                          <div className="py-1 text-sm text-slate-700">
                            <button
                              onClick={() => {
                                setActiveUserDropdown(false);
                                setAuthPopupOpen(true);
                                setAuthMode('signin');
                              }}
                              className="block w-full text-left px-4 py-2 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                              Sign In
                            </button>
                            <button
                              onClick={() => {
                                setActiveUserDropdown(false);
                                setAuthPopupOpen(true);
                                setAuthMode('signup');
                              }}
                              className="block w-full text-left px-4 py-2 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                              Sign Up
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={() => showToast(`Wishlist contains ${wishlist.length} item(s)`)}
                  className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
                  title="Wishlist"
                >
                  <Heart className="w-5 h-5" />
                  {wishlist.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white rounded-full text-xs font-bold flex items-center justify-center animate-scale">
                      {wishlist.length}
                    </span>
                  )}
                </button>

                {/* Shopping Cart Drawer Trigger */}
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl shadow-md shadow-indigo-200 transition-all hover:scale-105"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="text-xs font-bold hidden sm:inline">
                    ${cartSubtotal.toFixed(2)}
                  </span>
                  {cart.length > 0 && (
                    <span className="bg-amber-400 text-slate-900 text-xs font-extrabold px-2 py-0.5 rounded-full">
                      {cart.reduce((total, i) => total + i.quantity, 0)}
                    </span>
                  )}
                </button>

                {/* Mobile Hamburger Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {/* LOWER NAVBAR WITH DROPDOWNS FOR EVERY ITEM */}
          <nav className="hidden lg:flex items-center justify-between border-t border-slate-100 py-3 text-sm font-semibold text-slate-700">
            <div className="flex items-center space-x-1">

              {/* 1. CATEGORIES NAV ITEM DROPDOWN */}
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('categories')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                  <span>All Categories</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" />
                </button>

                {activeDropdown === 'categories' && (
                  <div className="absolute top-full left-0 w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 grid grid-cols-2 gap-3 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">Tech & Gadgets</h4>
                      <a href="#products" onClick={() => setSelectedCategory('Electronics')} className="block p-2 rounded-xl hover:bg-indigo-50 text-slate-800 hover:text-indigo-600">
                        <div className="font-semibold text-sm">Electronics</div>
                        <div className="text-xs text-slate-400">Headphones, Cameras, Speakers</div>
                      </a>
                      <a href="#products" onClick={() => setSelectedCategory('Accessories')} className="block p-2 rounded-xl hover:bg-indigo-50 text-slate-800 hover:text-indigo-600">
                        <div className="font-semibold text-sm">Accessories</div>
                        <div className="text-xs text-slate-400">Watches, Sunglasses, Straps</div>
                      </a>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">Lifestyle</h4>
                      <a href="#products" onClick={() => setSelectedCategory('Fashion')} className="block p-2 rounded-xl hover:bg-indigo-50 text-slate-800 hover:text-indigo-600">
                        <div className="font-semibold text-sm">Fashion</div>
                        <div className="text-xs text-slate-400">Backpacks, Jackets, Apparel</div>
                      </a>
                      <a href="#products" onClick={() => setSelectedCategory('Home & Office')} className="block p-2 rounded-xl hover:bg-indigo-50 text-slate-800 hover:text-indigo-600">
                        <div className="font-semibold text-sm">Home & Office</div>
                        <div className="text-xs text-slate-400">Desks, Ergonomic Chairs</div>
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* 2. DEALS & OFFERS NAV ITEM DROPDOWN */}
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('deals')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-rose-50 hover:text-rose-600 transition-colors text-rose-600 font-bold">
                  <Flame className="w-4 h-4 text-rose-500 animate-bounce" />
                  <span>Hot Deals & Offers</span>
                  <ChevronDown className="w-4 h-4 text-rose-400 group-hover:rotate-180 transition-transform" />
                </button>

                {activeDropdown === 'deals' && (
                  <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 space-y-2 z-50">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-rose-50 to-orange-50 border border-rose-100">
                      <div>
                        <span className="text-xs font-extrabold text-rose-600 uppercase">Flash Sale</span>
                        <p className="text-sm font-bold text-slate-800">Up to 60% OFF Today</p>
                      </div>
                      <Percent className="w-6 h-6 text-rose-500" />
                    </div>
                    <a href="#products" className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-rose-600 text-sm">Clearance Event Items</a>
                    <a href="#products" className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-rose-600 text-sm">Buy 1 Get 1 50% Off</a>
                    <a href="#products" className="block px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-rose-600 text-sm">Exclusive Promo Coupons</a>
                  </div>
                )}
              </div>

              {/* 3. NEW ARRIVALS NAV ITEM DROPDOWN */}
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('new')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>New Arrivals</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" />
                </button>

                {activeDropdown === 'new' && (
                  <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 space-y-1 z-50">
                    <a href="#products" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 font-medium text-sm">
                      ✨ Summer Drops 2026
                    </a>
                    <a href="#products" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 font-medium text-sm">
                      🚀 Next-Gen Tech Inventions
                    </a>
                    <a href="#products" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 font-medium text-sm">
                      🌱 Eco-Friendly Sustainable Line
                    </a>
                  </div>
                )}
              </div>

              {/* 4. BRANDS NAV ITEM DROPDOWN */}
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('brands')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  <Award className="w-4 h-4 text-indigo-500" />
                  <span>Top Brands</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" />
                </button>

                {activeDropdown === 'brands' && (
                  <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 grid grid-cols-2 gap-2 z-50">
                    {['Apple', 'Sony', 'Bose', 'Logitech', 'Samsung', 'Nike', 'Adidas', 'Zara'].map((brand) => (
                      <a key={brand} href="#products" className="p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-center font-bold text-slate-700 text-xs transition-colors">
                        {brand}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* 5. CUSTOMER CARE NAV ITEM DROPDOWN */}
              <div 
                className="relative group"
                onMouseEnter={() => setActiveDropdown('support')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                  <Headphones className="w-4 h-4 text-indigo-500" />
                  <span>Customer Support</span>
                  <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform" />
                </button>

                {activeDropdown === 'support' && (
                  <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 space-y-1 z-50">
                    <a href="#" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 text-sm">📦 Track Package Order</a>
                    <a href="#" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 text-sm">🔄 Easy 30-Day Returns</a>
                    <a href="#" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 text-sm">❓ Frequently Asked Questions</a>
                    <a href="#" className="block p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 text-sm">💬 Live Chat with Agent</a>
                  </div>
                )}
              </div>

            </div>

            {/* Quick Right Callout in lower navbar */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>24h Shipping Guaranteed</span>
            </div>
          </nav>
        </div>

        {/* MOBILE NAVIGATION MENU */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-4 animate-in slide-in-from-top-5">
            {/* Mobile Search */}
            <div className="flex items-center rounded-xl bg-slate-100 px-3 py-2 border border-slate-200">
              <Search className="w-4 h-4 text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>

            {/* Mobile Nav Links with Accordions */}
            <div className="space-y-2 text-sm font-semibold">
              <div className="border-b border-slate-100 pb-2">
                <button
                  onClick={() => setMobileDropdown(mobileDropdown === 'cat' ? null : 'cat')}
                  className="w-full flex justify-between items-center py-2 text-slate-800"
                >
                  <span className="flex items-center gap-2"><SlidersHorizontal className="w-4 h-4 text-indigo-600" /> Categories</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {mobileDropdown === 'cat' && (
                  <div className="pl-6 space-y-2 py-2 text-xs text-slate-600">
                    <p onClick={() => { setSelectedCategory('Electronics'); setMobileMenuOpen(false); }}>Electronics</p>
                    <p onClick={() => { setSelectedCategory('Fashion'); setMobileMenuOpen(false); }}>Fashion</p>
                    <p onClick={() => { setSelectedCategory('Accessories'); setMobileMenuOpen(false); }}>Accessories</p>
                    <p onClick={() => { setSelectedCategory('Home & Office'); setMobileMenuOpen(false); }}>Home & Office</p>
                  </div>
                )}
              </div>

              <div className="border-b border-slate-100 pb-2">
                <button
                  onClick={() => setMobileDropdown(mobileDropdown === 'deals' ? null : 'deals')}
                  className="w-full flex justify-between items-center py-2 text-rose-600"
                >
                  <span className="flex items-center gap-2"><Flame className="w-4 h-4" /> Hot Deals</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {mobileDropdown === 'deals' && (
                  <div className="pl-6 space-y-2 py-2 text-xs text-slate-600">
                    <p>Flash Sales</p>
                    <p>Clearance Items</p>
                    <p>Coupons</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => setMobileDropdown(mobileDropdown === 'support' ? null : 'support')}
                  className="w-full flex justify-between items-center py-2 text-slate-800"
                >
                  <span className="flex items-center gap-2"><Headphones className="w-4 h-4 text-indigo-500" /> Customer Support</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {mobileDropdown === 'support' && (
                  <div className="pl-6 space-y-2 py-2 text-xs text-slate-600">
                    <p>Track Order</p>
                    <p>Returns & Refunds</p>
                    <p>FAQs</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION WITH PROMOTIONAL BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white py-16 lg:py-24">
        {/* Decorative Grid Patterns & Lighting */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Next Generation Shopping Experience</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Discover Premium <br />
                <span className="bg-gradient-to-r from-amber-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  Products & Lifestyle
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Explore hand-picked electronics, high-fashion apparel, and minimalist home design essentials with fast express global delivery.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <a
                  href="#products"
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:scale-105"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#categories"
                  className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 backdrop-blur-sm flex items-center justify-center gap-2 transition-all"
                >
                  <span>Browse Categories</span>
                </a>
              </div>

              {/* Stats badges */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-md mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-black text-white">50k+</div>
                  <div className="text-xs text-slate-400">Happy Customers</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">4.9 ★</div>
                  <div className="text-xs text-slate-400">Store Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">24/7</div>
                  <div className="text-xs text-slate-400">Support Online</div>
                </div>
              </div>
            </div>

            {/* Hero Right Featured Card Showcase */}
            <div className="lg:col-span-5">
              <div className="relative group">
                {/* Glow border */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition duration-500"></div>
                
                <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
                  <div className="relative h-64 rounded-2xl overflow-hidden bg-slate-800">
                    <img
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
                      alt="Featured product"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                      Featured Drop
                    </div>
                  </div>

                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-white">Aura SoundPro Wireless</h3>
                      <p className="text-xs text-slate-400">Noise Cancelling Headphone</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-black text-amber-400">$199.99</span>
                      <span className="text-xs text-slate-500 line-through block">$249.99</span>
                    </div>
                  </div>

                  <button
                    onClick={() => addToCart(PRODUCTS[0])}
                    className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Quick Add To Cart</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED CATEGORY TILES */}
      <section id="categories" className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">Explore Collections</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Shop By Category</h2>
            </div>
            <button 
              onClick={() => setSelectedCategory('All')} 
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Electronics', count: '120+ Products', icon: '🎧', bg: 'from-blue-500/10 to-indigo-500/10' },
              { name: 'Accessories', count: '85+ Products', icon: '⌚', bg: 'from-amber-500/10 to-orange-500/10' },
              { name: 'Fashion', count: '210+ Products', icon: '🎒', bg: 'from-emerald-500/10 to-teal-500/10' },
              { name: 'Home & Office', count: '60+ Products', icon: '🛋️', bg: 'from-purple-500/10 to-pink-500/10' },
            ].map((cat) => (
              <button
                key={cat.name}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  const el = document.getElementById('products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`p-5 rounded-2xl bg-gradient-to-br ${cat.bg} border border-slate-200/80 hover:border-indigo-400 text-left transition-all hover:-translate-y-1 hover:shadow-lg group`}
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors">{cat.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{cat.count}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MIDDLE CONTENT: PRODUCT FILTER & CARD DESIGN ITEMS */}
      <main id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-indigo-600 inline-block"></span>
              <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">Curated Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
              Trending E-Commerce Items
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Showing {filteredProducts.length} results for category <strong className="text-slate-800">"{selectedCategory}"</strong>
            </p>
          </div>

          {/* Filter Bar Controls */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Category Filter Pills */}
            <div className="flex bg-slate-200/70 p-1 rounded-xl gap-1 text-xs font-bold overflow-x-auto">
              {['All', 'Electronics', 'Accessories', 'Fashion', 'Home & Office'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl focus:outline-none focus:border-indigo-500 cursor-pointer shadow-sm hover:border-slate-300"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* E-COMMERCE ITEM CARDS GRID */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300 p-8">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No matching items found</h3>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search query or selecting another category.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  {/* Top Image Container */}
                  <div className="relative aspect-square bg-slate-100 overflow-hidden cursor-pointer" onClick={() => setQuickViewProduct(product)}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badge Tag */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                      <span className={`${product.badgeColor} text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md`}>
                        {product.badge}
                      </span>
                    </div>

                    {/* Quick Wishlist Button */}
                    <button
                      onClick={(e) => toggleWishlist(product.id, e)}
                      className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md shadow-md transition-all ${
                        isWishlisted ? 'bg-rose-500 text-white' : 'bg-white/80 text-slate-700 hover:bg-white hover:text-rose-500'
                      }`}
                      title="Wishlist"
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>

                    {/* Quick View overlay button */}
                    <div className="absolute inset-x-0 bottom-3 px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setQuickViewProduct(product);
                        }}
                        className="w-full py-2 bg-slate-900/90 text-white rounded-xl text-xs font-bold backdrop-blur-sm flex items-center justify-center gap-1.5 shadow-lg hover:bg-slate-900"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Category & Rating */}
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                        <span className="font-semibold text-indigo-600">{product.category}</span>
                        <div className="flex items-center gap-1 text-amber-500 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{product.rating}</span>
                          <span className="text-slate-400 font-normal">({product.reviews})</span>
                        </div>
                      </div>

                      {/* Product Name */}
                      <h3 
                        onClick={() => setQuickViewProduct(product)}
                        className="font-bold text-slate-900 text-sm hover:text-indigo-600 transition-colors cursor-pointer line-clamp-1"
                      >
                        {product.name}
                      </h3>

                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Price & Add to Cart Action */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <div className="text-lg font-black text-slate-900">${product.price.toFixed(2)}</div>
                        <div className="text-xs text-slate-400 line-through">${product.oldPrice.toFixed(2)}</div>
                      </div>

                      <button
                        onClick={(e) => addToCart(product, e)}
                        className="p-2.5 rounded-xl bg-slate-100 hover:bg-indigo-600 text-slate-800 hover:text-white transition-all duration-200 shadow-sm"
                        title="Add to Cart"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

       </main>

       {/* RESPONSIVE FOOTER */}
       <footer className="bg-slate-900 text-slate-300">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

             {/* Brand & Newsletter */}
             <div className="sm:col-span-2 lg:col-span-1">
               <a href="#" className="flex items-center gap-2.5 mb-4">
                 <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-lg">
                   A
                 </div>
                 <div>
                   <span className="text-lg font-extrabold tracking-tight text-white">AURA</span>
                   <span className="text-xs block font-bold text-indigo-400 tracking-widest uppercase">Commerce</span>
                 </div>
               </a>
               <p className="text-sm text-slate-400 leading-relaxed mb-5">
                 Premium electronics, fashion, and home essentials delivered with speed and care.
               </p>
               <form onSubmit={handleNewsletter} className="flex gap-2">
                 <input
                   type="email"
                   placeholder="Your email"
                   value={newsletterEmail}
                   onChange={(e) => setNewsletterEmail(e.target.value)}
                   required
                   className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                 />
                 <button
                   type="submit"
                   className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl transition-colors"
                 >
                   <Mail className="w-4 h-4" />
                 </button>
               </form>
             </div>

             {/* Quick Links */}
             <div>
               <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Shop</h4>
               <ul className="space-y-2.5">
                 {['Electronics', 'Fashion', 'Accessories', 'Home & Office'].map((link) => (
                   <li key={link}>
                     <a href="#products" onClick={() => { setSelectedCategory(link); const el = document.getElementById('products'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }} className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">
                       {link}
                     </a>
                   </li>
                 ))}
                 <li>
                   <a href="#products" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">All Products</a>
                 </li>
                 <li>
                   <a href="#products" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Deals & Offers</a>
                 </li>
               </ul>
             </div>

             {/* Customer Service */}
             <div>
               <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Support</h4>
               <ul className="space-y-2.5">
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Help Center</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Track Order</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Returns & Refunds</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">FAQs</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Contact Us</a></li>
               </ul>
             </div>

             {/* Company & Contact */}
             <div>
               <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Company</h4>
               <ul className="space-y-2.5">
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">About Us</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Careers</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
                 <li><a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Terms of Service</a></li>
               </ul>
               <div className="mt-5 space-y-2">
                 <div className="flex items-center gap-2 text-sm text-slate-400">
                   <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                   <span>123 Commerce St, San Francisco</span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-slate-400">
                   <Phone className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                   <span>+1 (555) 123-4567</span>
                 </div>
                 <div className="flex items-center gap-2 text-sm text-slate-400">
                   <Mail className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                   <span>hello@auracommerce.com</span>
                 </div>
               </div>
             </div>
           </div>

           {/* Bottom Bar */}
           <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
             <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} AURA Commerce. All rights reserved.</p>
             <div className="flex items-center gap-4">
               <a href="#" className="text-slate-500 hover:text-indigo-400 transition-colors" aria-label="Twitter">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
               </a>
               <a href="#" className="text-slate-500 hover:text-indigo-400 transition-colors" aria-label="Instagram">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
               </a>
               <a href="#" className="text-slate-500 hover:text-indigo-400 transition-colors" aria-label="LinkedIn">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
               </a>
               <a href="#" className="text-slate-500 hover:text-indigo-400 transition-colors" aria-label="Facebook">
                 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
               </a>
             </div>
           </div>
         </div>
       </footer>

       {/* SHOPPING CART DRAWER OVERLAY */}
       
       
       {/* AUTHENTICATION POPUP */}
       {authPopupOpen && (
         <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl relative animate-in zoom-in-95">
             <button
               onClick={() => setAuthPopupOpen(false)}
               className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-slate-100 rounded-full"
             >
               <X className="w-5 h-5" />
             </button>
             
             <div className="space-y-6">
               {/* Header */}
               <div className="text-center">
                 <h2 className="text-xl font-bold text-slate-900">
                   {authMode === 'signin' ? 'Welcome Back!' : 'Create Account'}
                 </h2>
                 <p className="text-slate-600">
                   {authMode === 'signin' 
                     ? 'Sign in to your account to continue shopping'
                     : 'Create a new account to get started'}
                 </p>
               </div>
               
               {/* Form */}
               <form onSubmit={authMode === 'signin' ? handleSignIn : handleSignUp} className="space-y-4">
                 {/* Email */}
                 <div>
                   <label htmlFor="email" className="block text-slate-700 text-sm font-medium mb-1">
                     Email Address
                   </label>
                   <input
                     type="email"
                     id="email"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     required
                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                   />
                 </div>
                 
                 {/* Password */}
                 <div>
                   <label htmlFor="password" className="block text-slate-700 text-sm font-medium mb-1">
                     Password
                   </label>
                   <input
                     type="password"
                     id="password"
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     required
                     minLength={6}
                     className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                   />
                 </div>
                 
                 {/* Name (only for signup) */}
                 {authMode === 'signup' && (
                   <div>
                     <label htmlFor="name" className="block text-slate-700 text-sm font-medium mb-1">
                       Full Name
                     </label>
                     <input
                       type="text"
                       id="name"
                       value={name}
                       onChange={(e) => setName(e.target.value)}
                       required
                       className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                     />
                   </div>
                 )}
                 
                 {/* Forgot password (only for signin) */}
                 {authMode === 'signin' && (
                   <div className="text-right">
                     <button
                       type="button"
                       onClick={handleForgotPassword}
                       className="text-sm text-indigo-600 hover:text-indigo-500"
                     >
                       Forgot Password?
                     </button>
                   </div>
                 )}
                 
                 {/* Submit Button */}
                 <button
                   type="submit"
                   disabled={authLoading}
                   className={`w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-lg transition-colors ${
                     authLoading ? 'opacity-70 cursor-not-allowed' : ''
                   }`}
                 >
                   {authLoading ? 'Processing...' : authMode === 'signin' ? 'Sign In' : 'Create Account'}
                 </button>
                 
                 {/* Alternative options */}
                 <div className="text-center">
                   <div className="relative">
                     <div className="h-0.5 bg-slate-200"></div>
                     <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white px-2 text-slate-500 text-xs">
                       Or continue with
                     </span>
                   </div>
                   
                   <button
                     type="button"
                     onClick={handleGoogleSignIn}
                     className="w-full flex items-center justify-center gap-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-50"
                   >
                     <span className="flex items-center justify-center w-6 h-6 bg-slate-200 rounded-full">
                       <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83-2.83M18.17 18.17l2.83 2.83M4.93 19.07l2.83 2.83M18.17 5.93l2.83-2.83"/></svg>
                     </span>
                     <span>Continue with Google</span>
                   </button>
                 </div>
                 
                 {/* Switch mode */}
                 <div className="text-center text-sm">
                   <p className="text-slate-500">
                     {authMode === 'signin' 
                       ? "Don't have an account? "
                       : 'Already have an account? '}
                     <button
                       type="button"
                       onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
                       className="font-medium text-indigo-600 hover:text-indigo-500 underline"
                     >
                       {authMode === 'signin' ? 'Sign Up' : 'Sign In'}
                     </button>
                   </p>
                 </div>
               </form>
               
               {/* Messages */}
               {authError && (
                 <div className="p-3 bg-rose-50 text-sm text-rose-600 rounded-lg">
                   {authError}
                 </div>
               )}
               
               {authSuccess && (
                 <div className="p-3 bg-emerald-50 text-sm text-emerald-600 rounded-lg">
                   {authSuccess}
                 </div>
               )}
             </div>
           </div>
         </div>
       )}
     </div>
   );
 }
