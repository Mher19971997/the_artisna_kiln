'use client';

import React from 'react';
import Animation from '../Animation';

export default function Header() {
  const leftTiles = [
    { text: '✦', bg: 'bg-[#3B4E67] text-[#FAF6F0] rotate-[-3deg]' },
    { text: '●', bg: 'bg-[#D9C3B0] text-[#8C6239] rotate-[2deg]' },
    { text: '❖', bg: 'bg-[#D4E2D4] text-[#4A6B5B] rotate-[-1deg]' },
  ];

  const rightTiles = [
    { text: '⚛', bg: 'bg-[#D0D9E0] text-[#3B4E67] rotate-[4deg]' },
    { text: '✿', bg: 'bg-[#EAD5C3] text-[#8C6239] rotate-[-2deg]' },
    { text: '★', bg: 'bg-[#F2E3C6] text-[#C49A45] rotate-[3deg]' },
  ];

  return (
    <header className="w-full py-20 px-2 bg-transparent text-[#3E332E] flex flex-col items-center relative overflow-hidden">
      <Animation 
        rotationRange={[10, -10, 10]} 
        imgSrc="/leaf.png" 
        className="absolute top-0 left-20 w-32 md:w-48 rotate-[-20deg]" 
      />

      <div className="absolute top-[-10] right-0 w-32 md:w-48 rotate-[200deg] scale-x-[1]">
        <Animation 
          rotationRange={[10, -10, 10]} 
          imgSrc="/leaf.png" 
        />
      </div>
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2 md:gap-6 w-full max-w-4xl">

        {/* Левые плитки */}
        <div className="flex gap-1 md:gap-2">
          {leftTiles.map((tile, i) => (
            <div key={i} className={`w-6 h-6 md:w-8 md:h-8 rounded-md border border-[#3E332E] flex items-center justify-center text-[10px] md:text-sm font-bold shadow-sm ${tile.bg}`}>
              {tile.text}
            </div>
          ))}
        </div>

        <h1 className="text-xl md:text-5xl font-serif font-black tracking-tight text-[#1A110B] text-center select-none px-2">
          CERAMIC TILE ORDER FORM
        </h1>

        {/* Правые плитки */}
        <div className="flex gap-1 md:gap-2">
          {rightTiles.map((tile, i) => (
            <div key={i} className={`w-6 h-6 md:w-8 md:h-8 rounded-md border border-[#3E332E] flex items-center justify-center text-[10px] md:text-sm font-bold shadow-sm ${tile.bg}`}>
              {tile.text}
            </div>
          ))}
        </div>

      </div>

      {/* Подзаголовок */}
      <h2 className="text-xs md:text-sm tracking-[0.3em] font-bold uppercase text-[#7A685A] mt-6">
        The Artisan Kiln
      </h2>
    </header>
  );
}