'use client';

import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/store/store';
import { placeTile, selectTile } from '@/src/store/designSlice';

interface TileItem {
    id: string;
    imageText: string;
    bgColor: string;
}

export default function TileCanvas({ tiles }: { tiles: TileItem[] }) {
    const dispatch = useDispatch();

    const grid = useSelector((state: RootState) => state.design.grid);
    const selectedTileId = useSelector((state: RootState) => state.design.selectedTileId);

    const handleDragStart = (e: React.DragEvent, id: string) => {
        dispatch(selectTile(id));
        e.dataTransfer.setData('tileId', id);
    };

    const handleDrop = (e: React.DragEvent, row: number, col: number) => {
        e.preventDefault();
        dispatch(placeTile({ row, col }));
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    return (
        <div className="bg-[#FAF6F0] p-5 rounded-xl border border-[#E6D8C9] shadow-sm flex flex-col mt-14 w-full">
            <div className="flex flex-col lg:flex-row gap-6">

                {/* Сетка */}
                <div className="flex-1">
                    <div className="text-center mb-3">
                        <h3 className="text-lg font-bold uppercase tracking-widest text-[#3E332E]">Visualize Your Order:</h3>
                    </div>

                    <div className="bg-white border-2 border-dashed border-[#C4B1A0] rounded-lg p-2 overflow-auto bg-opacity-60 shadow-inner">
                        <div className="grid grid-cols-7 gap-1 min-w-[300px]">
                            {grid.map((row, rowIndex) =>
                                row.map((tileId, colIndex) => {
                                    const tileData = tiles.find((t) => t.id === tileId);
                                    return (
                                        <div
                                            key={`${rowIndex}-${colIndex}`}
                                            onDragOver={handleDragOver}
                                            onDrop={(e) => handleDrop(e, rowIndex, colIndex)}
                                            onClick={() => dispatch(placeTile({ row: rowIndex, col: colIndex }))}
                                            className={`aspect-square border border-[#E6D8C9] rounded flex items-center justify-center cursor-pointer transition-all ${tileData ? `${tileData.bgColor} shadow-md` : 'bg-[#FAF8F5]'
                                                }`}
                                        >
                                            {tileData && <span className="text-xl md:text-2xl select-none">{tileData.imageText}</span>}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>

                {/* Палитра */}
                <div className="lg:w-1/4 border-t lg:border-t-0 lg:border-l border-[#D9C3B0] pt-4 lg:pt-0 lg:pl-4">
                    <h3 className="text-lg font-bold uppercase text-center mb-4 text-[#3E332E]">DESIGN PALETTE</h3>
                    <div className="grid grid-cols-4 lg:grid-cols-2 gap-2.5">
                        {tiles.map((tile) => (
                            <button
                                key={tile.id}
                                draggable
                                onDragStart={(e) => handleDragStart(e, tile.id)}
                                onClick={() => dispatch(selectTile(tile.id))}
                                className={`aspect-square rounded-xl border-2 p-1.5 flex items-center justify-center transition-transform hover:scale-105 ${selectedTileId === tile.id ? 'border-[#3E332E] scale-110 shadow-lg' : 'border-[#E07A5F]'
                                    }`}
                            >
                                <span className="text-3xl">{tile.imageText}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
