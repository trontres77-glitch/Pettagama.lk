'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, User, Heart, Menu, X, ChevronDown, Phone } from 'lucide-react';
import { useCart } from './CartContext';

const FB_URL = 'https://www.facebook.com/official.pettagama';
const IG_URL = 'https://www.instagram.com/pettagama.lk';
const TT_URL = 'https://www.tiktok.com/@pettagama.lk';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop Materials', href: '/shop', dropdown: true },
  { label: 'Categories', href: '/categories', dropdown: true },
  { label: 'Craft Worlds', href: '/craft-worlds', badge: 'New' },
  { label: 'Bulk Orders', href: '/bulk' },
  { label: 'Inspiration', href: '/inspiration' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar({ onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [searchExpanded, setSearchExpanded] = useState(false);
  const { count } = useCart();
  const searchRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (searchExpanded && searchRef.current) searchRef.current.focus();
  }, [searchExpanded]);

  // Check if admin is logged in
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    try {
      const token = localStorage.getItem('admin_token');
      const user = JSON.parse(localStorage.getItem('admin_user') || '{}');
      if (token && user?.role === 'admin') setIsAdmin(true);
    } catch {}
  }, []);

  const doSearch = () => {
    if (search.trim()) window.location.href = '/shop?search=' + encodeURIComponent(search);
  };

  return (
    <div className={'sticky top-0 z-50 transition-shadow duration-300' + (scrolled ? ' shadow-xl' : '')}>

      {/* TOP INFO BAR */}
      <div style={{ background: '#0F172A' }} className="text-white text-[11px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="hidden sm:inline">🚚 Free delivery on orders over <strong>LKR 5,000</strong>&nbsp;|&nbsp;🇱🇰 Islandwide Delivery</span>
          <span className="sm:hidden text-[10px]">🚚 Free delivery over LKR 5,000</span>
          <div className="flex items-center gap-3 sm:gap-4">
            <a href="/contact" className="hover:underline hidden sm:inline">Help Center</a>
            <a href="/contact" className="hover:underline hidden sm:inline">Track Order</a>
            <a href="tel:+94774602572" className="flex items-center gap-1 hover:opacity-80 sm:hidden text-[10px]">
              <Phone size={10} /> Call Us
            </a>
            <div className="flex items-center gap-2.5">
              <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href={TT_URL} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 448 512"><path d="M448 209.91a210.06 210.06 0 0 1-122.77-39.25V349.38A162.55 162.55 0 1 1 185 188.31V278.2a74.62 74.62 0 1 0 52.23 71.18V0l88 0a121.18 121.18 0 0 0 1.86 22.17A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE BAR */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <Link href="/" className="flex flex-col items-start flex-shrink-0" onClick={() => setMobileOpen(false)}>
            <span className="text-2xl sm:text-3xl font-black leading-none tracking-tight" style={{ color: '#1a2442', fontFamily: 'var(--font-playfair)' }}>
              Pettagama<span style={{ color: '#e11d48' }}>.lk</span>
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-gray-400 font-semibold mt-0.5 hidden sm:block">Everything for Arts &amp; Crafts</span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-xl relative">
            <input
              type="text"
              placeholder="Search raw materials, tools, kits & more..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && doSearch()}
              className="w-full pl-5 pr-14 py-2.5 rounded-full bg-gray-100 border border-gray-200 text-sm focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all outline-none"
            />
            <button onClick={doSearch} className="absolute right-1 top-1 bottom-1 px-4 rounded-full text-white flex items-center hover:opacity-90 transition-opacity" style={{ background: '#1a2442' }}>
              <Search size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0" style={{ color: '#1a2442' }}>
            {!searchExpanded && (
              <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors" onClick={() => setSearchExpanded(true)}>
                <Search size={20} strokeWidth={1.5} />
              </button>
            )}
            {searchExpanded && (
              <div className="md:hidden flex items-center gap-2">
                <input ref={searchRef} type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') doSearch(); if (e.key === 'Escape') setSearchExpanded(false); }} className="w-36 px-3 py-2 rounded-full bg-gray-100 border border-gray-200 text-sm outline-none" />
                <button onClick={() => setSearchExpanded(false)}><X size={18} className="text-gray-400" /></button>
              </div>
            )}
            <Link href={isAdmin ? "/admin" : "/account"} className="hidden sm:flex items-center gap-1.5 group p-1.5 hover:bg-gray-50 rounded-full transition-colors">
              <User size={20} strokeWidth={1.5} />
              <span className="hidden lg:block text-[11px] font-semibold group-hover:text-red-500 transition-colors">{isAdmin ? 'Admin' : 'Account'}</span>
            </Link>
            <button onClick={onCartOpen} className="relative p-1.5 group hover:bg-gray-50 rounded-full transition-colors">
              <ShoppingCart size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white" style={{ background: '#e11d48' }}>
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>
            <button className="p-1.5 group hover:bg-gray-50 rounded-full transition-colors hidden sm:flex">
              <Heart size={20} strokeWidth={1.5} className="group-hover:fill-red-500 group-hover:stroke-red-500 transition-colors" />
            </button>
            <button className="md:hidden p-1.5 hover:bg-gray-100 rounded-full transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM NAV — desktop */}
      <div className="bg-white border-b border-gray-100 hidden md:block">
        <nav className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center justify-center gap-6 lg:gap-8 text-[11px] font-semibold uppercase tracking-wide py-2.5" style={{ color: '#1a2442' }}>
            {NAV_LINKS.map(link => (
              <li key={link.href} className="flex items-center gap-1">
                <Link href={link.href} className="flex items-center gap-1 py-1 hover:text-red-500 transition-colors whitespace-nowrap">
                  {link.label}
                  {link.badge && <span className="ml-1 bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">{link.badge}</span>}
                </Link>
                {link.dropdown && <ChevronDown size={10} className="text-gray-400" />}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-xl">
          <div className="px-4 pt-3 pb-2">
            <div className="relative">
              <input type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && doSearch()} className="w-full pl-4 pr-12 py-2.5 rounded-full bg-gray-100 border border-gray-200 text-sm outline-none" />
              <button onClick={doSearch} className="absolute right-1 top-1 bottom-1 px-3 rounded-full text-white flex items-center" style={{ background: '#1a2442' }}><Search size={13} /></button>
            </div>
          </div>
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wide text-gray-800 hover:bg-red-50 hover:text-red-600 border-b border-gray-50 transition-colors">
              {l.label}
              {l.badge && <span className="bg-red-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full">{l.badge}</span>}
            </Link>
          ))}
          <div className="flex items-center justify-between px-5 py-4 bg-gray-50">
            <Link href={isAdmin ? "/admin" : "/account"} onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-red-500">
              <User size={14} /> {isAdmin ? 'Admin Panel' : 'Account'}
            </Link>
            <a href="https://wa.me/94774602572" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-semibold text-green-700">💬 WhatsApp</a>
            <a href="tel:+94774602572" className="flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-red-500">
              <Phone size={14} /> Call Us
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
