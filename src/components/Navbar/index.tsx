'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, User, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/collections' },
    { name: 'About Us', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Blog', href: '/blog' },
  ];

  return (
    <nav className="bg-[#FAF6F0] border-b border-[#D9C3B0] text-[#3E332E] sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex flex-col items-start group">
          <span className="font-serif text-xl font-bold tracking-wider uppercase group-hover:text-amber-800 transition-colors">
            The Artisan Kiln
          </span>
          <span className="text-[9px] uppercase tracking-widest text-[#8C7662] -mt-0.5">
            Ceramic Studio
          </span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#7A685A]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-black transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-amber-700 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* ACTIONS (Icons) */}
        <div className="hidden lg:flex items-center gap-5 text-[#7A685A]">
          <Link href="/profile" className="hover:text-black transition-colors p-1" title="Profile">
            <User size={20} strokeWidth={1.8} />
          </Link>
          
          <Link href="/cart" className="hover:text-black transition-colors p-1 relative" title="Cart">
            <ShoppingBag size={20} strokeWidth={1.8} />
            <span className="absolute -top-1 -right-1 bg-amber-700 text-white text-[9px] font-mono rounded-full w-4 h-4 flex items-center justify-center font-bold">
              3
            </span>
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="flex lg:hidden items-center gap-4">
          <Link href="/cart" className="text-[#7A685A] hover:text-black relative p-1">
            <ShoppingBag size={20} strokeWidth={1.8} />
          </Link>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#7A685A] hover:text-black focus:outline-none p-1"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isOpen && (
        <div className="lg:hidden bg-[#FAF6F0] border-t border-[#E6D8C9] px-6 py-6 space-y-4 shadow-inner animate-fadeIn">
          <div className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-wider text-[#7A685A]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-black transition-colors py-1 block border-b border-[#EFEBE6] last:border-0"
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          {/* Профиль в мобильном меню */}
          <div className="pt-4 border-t border-[#D9C3B0] flex items-center gap-3">
            <Link
              href="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#7A685A] hover:text-black"
            >
              <User size={18} />
              <span>My Profile</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}