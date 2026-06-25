'use client';

import { addItem, removeItem, setInitialCart, updateQuantity } from '@/src/store/cartSlice';
import { AppDispatch, RootState } from '@/src/store/store';
import { CartItemType } from '@/src/types';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

interface TileItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  imageText: string;
  bgColor: string;
}

interface TileCartProps {
  initialTiles: TileItem[];
  onTilesChange?: (tiles: TileItem[]) => void;
}

const QUANTITY_STEP = 25;

const NEW_TILE_DEFAULT: Omit<TileItem, 'id'> = {
  name: 'NEW COLLECTION',
  unitPrice: 25,
  quantity: 25,
  imageText: '🏺',
  bgColor: 'bg-stone-50 text-stone-900',
};

const tileToCartItem = (tile: TileItem): CartItemType => ({
  product: {
    id: tile.id,
    name: tile.name,
    price: tile.unitPrice,
    image: tile.imageText,
    color: tile.bgColor,
  },
  quantity: tile.quantity,
});

const cartItemToTile = (item: CartItemType): TileItem => ({
  id: item.product.id,
  name: item.product.name,
  unitPrice: item.product.price,
  quantity: item.quantity,
  imageText: item.product.image ?? '',
  bgColor: item.product.color ?? '',
});

export default function TileCart({ initialTiles, onTilesChange }: TileCartProps) {
  const dispatch = useDispatch<AppDispatch>();

  const { items, subtotal, shipping, grandTotal } = useSelector(
    (state: RootState) => state.cart
  );

  const tiles: TileItem[] = items.map(cartItemToTile);

  useEffect(() => {
    dispatch(setInitialCart(initialTiles.map(tileToCartItem)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    onTilesChange?.(tiles);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const handleQuantityChange = (id: string, value: number) => {
    dispatch(updateQuantity({ id, quantity: Math.max(0, value) }));
  };

  const handleAddSample = (id: string) => {
    const tile = tiles.find((t) => t.id === id);
    if (tile) {
      dispatch(updateQuantity({ id, quantity: tile.quantity + QUANTITY_STEP }));
    }
  };

  const handleRemove = (id: string) => {
    dispatch(removeItem(id));
  };

  const handleAddNewTile = () => {
    const newTile: TileItem = {
      id: Date.now().toString(),
      ...NEW_TILE_DEFAULT,
    };
    dispatch(addItem(tileToCartItem(newTile)));
  };

  const getPatternStyle = (imageText: string) => {
    let svgString = '';

    if (imageText === '🌊') {
      svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="15" viewBox="0 0 30 15"><path d="M0 10 Q 7.5 5, 15 10 T 30 10 M0 5 Q 7.5 0, 15 5 T 30 5" fill="none" stroke="#2B4C7E" stroke-width="1.5"/></svg>`;
    } else if (imageText === '🌿') {
      svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M2,22 Q12,12 22,2 M6,14 Q12,10 14,6 M14,18 Q16,12 20,10" fill="none" stroke="#2E5A44" stroke-width="1.5"/></svg>`;
    } else if (imageText === '🔸') {
      svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><circle cx="5" cy="5" r="2" fill="#C87A53"/><circle cx="15" cy="15" r="3" fill="#C87A53"/><circle cx="15" cy="5" r="1.5" fill="#C87A53"/><circle cx="5" cy="15" r="1.5" fill="#C87A53"/></svg>`;
    } else {
      svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M12,2 L14,9 L21,9 L16,13 L18,20 L12,16 L6,20 L8,13 L3,9 L10,9 Z" fill="none" stroke="#D4AF37" stroke-width="1" opacity="0.6"/></svg>`;
    }

    return {
      backgroundImage: `url("data:image/svg+xmlMetadata,${encodeURIComponent(svgString)}")`,
      backgroundSize: 'auto',
      backgroundRepeat: 'repeat',
    };
  };

  return (
    <div className="text-black font-sans select-none w-full max-w-[800px] mx-auto p-2">
      <h2 className="text-xl md:text-2xl font-black uppercase tracking-wide mb-4 text-left">
        SHOPPING CART & DESIGN TOOL
      </h2>

      <div className="overflow-x-auto border-1 border-black">
        <table className="w-full text-center text-xs border-collapse bg-transparent">
          <thead>
            <tr className="bg-[#E6DBC4] border-b-2 border-black font-black uppercase text-[11px] tracking-wider text-black">
              <th className="py-3 px-2 border-r-1 border-black w-[25%]">Tile Collection</th>
              <th className="py-3 px-2 border-r-1 border-black w-[25%]">Item</th>
              <th className="py-3 px-2 border-r-1 border-black w-[18%]">Quantity<br /><span className="lowercase font-normal">(sq. ft.)</span></th>
              <th className="py-3 px-2 border-r-1 border-black w-[17%]">Unit Price<br /><span className="normal-case font-normal">($)</span></th>
              <th className="py-3 px-2 w-[15%]">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tiles.map((tile) => (
              <tr key={tile.id} className="border-b-2 border-black last:border-b-0 font-bold text-black h-24">
                <td className="p-2 border-r-1 border-black font-black text-[11px] tracking-wide uppercase">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="w-12 h-12 border-1 border-black flex items-center justify-center text-4xl bg-white relative">
                      <span className="relative z-10">{tile.imageText}</span>
                      <div className="absolute inset-0.5 border-stone-300 pointer-events-none" />
                    </div>
                    <span>{tile.name}</span>
                  </div>
                </td>

                <td className="p-2 border-r-1 border-black">
                  <div className="w-16 h-16 mx-auto bg-white flex items-center justify-center text-6xl">
                    <span className="select-none">{tile.imageText}</span>
                  </div>
                </td>

                <td className="p-2 border-r-1 border-black font-mono text-sm md:text-base">
                  <div className="flex items-center justify-center">
                    <span className="text-black font-sans font-bold text-lg mr-1">[</span>

                    <button
                      type="button"
                      onClick={() => handleQuantityChange(tile.id, Math.max(0, tile.quantity - 1))}
                      className="px-1 text-stone-500 hover:text-black font-black text-sm transition-colors cursor-pointer"
                    >
                      –
                    </button>

                    <input
                      type="number"
                      value={tile.quantity}
                      min="0"
                      onChange={(e) => handleQuantityChange(tile.id, Math.max(0, parseInt(e.target.value) || 0))}
                      className="w-12 text-center bg-transparent font-black focus:outline-none text-black font-mono mx-0.5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />

                    <button
                      type="button"
                      onClick={() => handleQuantityChange(tile.id, tile.quantity + 1)}
                      className="px-1 text-stone-500 hover:text-black font-black text-sm transition-colors cursor-pointer"
                    >
                      +
                    </button>

                    <span className="text-black font-sans font-bold text-lg ml-1">]</span>
                  </div>
                </td>

                <td className="p-2 border-r-1 border-black font-mono text-sm md:text-base text-stone-800">
                  [<span className="font-black">${tile.unitPrice.toFixed(2)}</span>]
                </td>

                <td className="p-2">
                  <div className="flex items-center justify-center gap-2.5">

                    <button
                      onClick={() => handleAddSample(tile.id)}
                      className="flex flex-col items-center justify-center group"
                    >
                      <div className="w-8 h-8 border-1 border-black bg-[#CDDEC1] hover:bg-[#BAC7B6] active:bg-[#A3B3A0] flex items-center justify-center active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-black" strokeWidth="3">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </div>
                      <span className="text-[8px] font-black tracking-tighter mt-1 text-stone-500 group-hover:text-black">ADD</span>
                    </button>

                    <button
                      onClick={() => handleRemove(tile.id)}
                      className="flex flex-col items-center justify-center group"
                    >
                      <div className="w-8 h-8 border-1 border-black bg-[#D9A383] hover:bg-[#C58E6E] active:bg-[#AC7758] flex items-center justify-center active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-black" strokeWidth="2.5" strokeLinecap="round">
                          <rect x="6" y="7" width="12" height="13" />
                          <line x1="4" y1="7" x2="20" y2="7" strokeWidth="3" />
                          <line x1="9" y1="3" x2="15" y2="3" />
                          <line x1="10" y1="11" x2="10" y2="16" />
                          <line x1="14" y1="11" x2="14" y2="16" />
                        </svg>
                      </div>
                      <span className="text-[8px] font-black tracking-tighter mt-1 text-stone-500 group-hover:text-black">REMOVE</span>
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 px-1">

        <button
          onClick={handleAddNewTile}
          className="flex items-center gap-2 bg-[#E6DBC4] hover:bg-[#DECBB7] active:bg-[#D3BEA6] border-1 border-black text-[11px] font-black uppercase px-3 py-2 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
        >
          <span className="font-black text-sm">+</span>
          <div className="w-5 h-5 border border-black bg-[#D9A383] inline-block -mb-0.5 mx-0.5" />
          ADD NEW TILE TO CART
        </button>

        <div className="font-mono text-xs md:text-sm font-black space-y-1.5 self-end w-full sm:w-auto min-w-[260px]">
          <div className="flex justify-between items-center gap-4">
            <span className="uppercase tracking-wider">SUBTOTAL:</span>
            <span className="inline-block border-1 border-black bg-white px-3 py-0.5 min-w-[120px] text-right">
              [ <span className="font-bold">${subtotal.toFixed(2)}</span> ]
            </span>
          </div>
          <div className="flex justify-between items-center gap-4">
            <span className="uppercase tracking-wider">SHIPPING:</span>
            <span className="inline-block border-1 border-black bg-white px-3 py-0.5 min-w-[120px] text-right">
              [ <span className="font-bold">${shipping.toFixed(2)}</span> ]
            </span>
          </div>
          <div className="flex justify-between items-center gap-4 text-sm md:text-base font-black">
            <span className="uppercase tracking-wider">GRAND TOTAL:</span>
            <span className="inline-block border-1 border-black bg-[#E6DBC4] px-3 py-0.5 min-w-[120px] text-right">
              [ <span className="font-extrabold">${grandTotal.toFixed(2)}</span> ]
            </span>
          </div>
        </div>
      </div>
    </div>

  );
}