'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-6 px-4 select-none text-[#2C2520]">
      
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center gap-4">
        
        {/* Ссылки */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#5C524A]">
          <a href="#terms" className="hover:text-black transition-colors">Terms</a>
          <a href="#privacy" className="hover:text-black transition-colors">Privacy</a>
          <a href="#shipping" className="hover:text-black transition-colors">Shipping</a>
          <a href="#contact" className="hover:text-black transition-colors">Contact</a>
        </nav>

        {/* Копирайт */}
        <p className="text-[9px] tracking-[0.2em] font-medium text-[#968A80] uppercase text-center">
          © 2026 The Artisan Kiln. All rights reserved.
        </p>

      </div>
    </footer>
  );
}