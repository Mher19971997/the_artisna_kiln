'use client';

import React, { useState, useMemo } from 'react';
import Header from '../components/Header';
import TileCart from '../components/TileCart';
import TileCanvas from '../components/TileCanvas';
import TileOrderSummary from '../components/TileOrderSummary';

interface TileItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  imageText: string;
  bgColor: string;
}

const INITIAL_TILES: TileItem[] = [
  { id: '1', name: 'OCEAN WAVE', unitPrice: 28, quantity: 150, imageText: '🌊', bgColor: 'bg-blue-50 text-blue-900' },
  { id: '2', name: 'FOREST FERN', unitPrice: 30, quantity: 75, imageText: '🌿', bgColor: 'bg-emerald-50 text-emerald-900' },
  { id: '3', name: 'TERRACOTTA DOT', unitPrice: 26, quantity: 200, imageText: '🔸', bgColor: 'bg-orange-50 text-amber-900' },
  { id: '4', name: 'YELLOW STAR', unitPrice: 29, quantity: 50, imageText: '⭐', bgColor: 'bg-yellow-50 text-yellow-900' },
];

export default function Home() {
  // Home больше не содержит add/remove/quantity-логику — она внутри TileCart.
  // Здесь остаётся только зеркало tiles, нужное Canvas и OrderSummary.
  const [tiles, setTiles] = useState<TileItem[]>(INITIAL_TILES);

  const subtotal = useMemo(() => {
    return tiles.reduce((acc, tile) => acc + tile.unitPrice * tile.quantity, 0);
  }, [tiles]);

  return (
    <div className="min-h-screen bg-[#F4EBE1] pb-12 px-6">
      <div className="max-w-[1700px] mx-auto space-y-6">

        <Header />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4">
            <TileCart
              initialTiles={INITIAL_TILES}
              onTilesChange={setTiles}
            />
          </div>

          <div className="lg:col-span-5">
            <TileCanvas tiles={tiles} />
          </div>

          <div className="lg:col-span-3">
            <TileOrderSummary subtotal={subtotal} />
          </div>
        </div>

      </div>
    </div>
  );
}