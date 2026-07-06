import React, { useState } from 'react';
import { MapPin, Compass, ZoomIn, ZoomOut, Layers, Sparkles, Navigation } from 'lucide-react';

interface MapMockupProps {
  lat: number;
  lng: number;
  address: string;
  title: string;
}

export const MapMockup: React.FC<MapMockupProps> = ({ lat, lng, address, title }) => {
  const [mapType, setMapType] = useState<'luxury' | 'satellite'>('luxury');
  const [zoom, setZoom] = useState(15);

  // Generate some premium points of interest based on the address/title
  const getPOIs = (addr: string) => {
    if (addr.includes('Bel Air') || addr.includes('Beverly Hills') || addr.includes('Malibu')) {
      return [
        { name: "Bel-Air Country Club", distance: "0.8 miles", type: "Leisure" },
        { name: "Rodeo Drive Boutique District", distance: "2.4 miles", type: "Shopping" },
        { name: "The Beverly Hills Hotel", distance: "1.5 miles", type: "Dining" },
        { name: "Getty Center Museum", distance: "3.1 miles", type: "Culture" }
      ];
    } else if (addr.includes('Manhattan') || addr.includes('Fifth Avenue')) {
      return [
        { name: "Central Park South Entrance", distance: "0.2 miles", type: "Leisure" },
        { name: "The Plaza Hotel Dining", distance: "0.1 miles", type: "Dining" },
        { name: "Museum of Modern Art (MoMA)", distance: "0.4 miles", type: "Culture" },
        { name: "Fifth Avenue Shopping", distance: "0.0 miles", type: "Shopping" }
      ];
    } else if (addr.includes('Greenwich')) {
      return [
        { name: "Greenwich Country Club", distance: "1.2 miles", type: "Leisure" },
        { name: "Bruce Museum", distance: "2.8 miles", type: "Culture" },
        { name: "Greenwich Harbor Marina", distance: "3.5 miles", type: "Leisure" },
        { name: "L'Escale Restaurant", distance: "3.4 miles", type: "Dining" }
      ];
    } else {
      return [
        { name: "Aspen Mountain Ski Resort", distance: "0.4 miles", type: "Leisure" },
        { name: "Wheeler Opera House", distance: "0.9 miles", type: "Culture" },
        { name: "Matsuhisa Aspen", distance: "0.8 miles", type: "Dining" },
        { name: "Aspen Golf Club", distance: "2.1 miles", type: "Leisure" }
      ];
    }
  };

  const pois = getPOIs(address);

  return (
    <div className="relative w-full h-[450px] bg-slate-900 rounded-sm overflow-hidden border border-slate-800 shadow-inner group">
      
      {/* Map Background Canvas (Mocking Vector Map) */}
      <div className={`absolute inset-0 transition-all duration-700 ${
        mapType === 'satellite' ? 'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-emerald-950 to-slate-950 opacity-90' : 'bg-slate-950'
      }`}>
        
        {/* Stylized Grid Lines for Luxury Map */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        {/* Stylized Abstract Topographic/Road Curves */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          {/* Roads */}
          <path d="M-100,150 Q200,80 500,200 T1100,100" fill="none" stroke="#C5A880" strokeWidth="4" />
          <path d="M200,-50 Q400,300 100,600" fill="none" stroke="#C5A880" strokeWidth="2" />
          <path d="M700,-50 Q600,200 900,600" fill="none" stroke="#C5A880" strokeWidth="1.5" />
          <path d="M-50,380 Q450,420 950,300" fill="none" stroke="#C5A880" strokeWidth="2.5" />
          
          {/* Water Body */}
          <path d="M800,0 C900,150 750,350 950,500 L1100,500 L1100,0 Z" fill={mapType === 'satellite' ? '#064e3b' : '#0f172a'} opacity="0.4" />
          
          {/* Topo contour lines */}
          <path d="M50,150 Q120,180 200,120 T400,150" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="5,5" />
          <path d="M80,180 Q150,210 230,150 T430,180" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="5,5" />
        </svg>

        {/* GLOWING CENTER PIN (The Property) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
          {/* Outer ripples */}
          <div className="absolute w-24 h-24 bg-amber-500/10 rounded-full animate-ping duration-3000" />
          <div className="absolute w-12 h-12 bg-amber-500/20 rounded-full animate-pulse" />
          
          {/* Pin */}
          <div className="relative bg-slate-950 border border-amber-500 p-2.5 rounded-full shadow-xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
            <MapPin className="w-6 h-6 text-amber-500 fill-amber-500/20" />
          </div>
          
          {/* Label */}
          <div className="mt-2.5 bg-slate-950/95 border border-amber-500/30 px-3.5 py-1.5 rounded-sm shadow-2xl backdrop-blur-sm whitespace-nowrap text-center">
            <p className="text-[10px] uppercase tracking-widest text-amber-500 font-bold">Aurelia Property</p>
            <p className="text-xs text-white font-medium font-serif mt-0.5">{title}</p>
          </div>
        </div>

        {/* POI Markers on Map */}
        {pois.map((poi, idx) => {
          // Semi-random placement around center for visualization
          const offsets = [
            { top: '25%', left: '30%' },
            { top: '35%', left: '75%' },
            { top: '70%', left: '25%' },
            { top: '75%', left: '65%' }
          ];
          const pos = offsets[idx % offsets.length];

          return (
            <div
              key={poi.name}
              style={{ top: pos.top, left: pos.left }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 group/poi z-10"
            >
              <div className="w-2.5 h-2.5 bg-slate-400 border border-slate-950 rounded-full group-hover/poi:bg-amber-400 group-hover/poi:scale-125 transition-all duration-300" />
              <div className="bg-slate-950/80 border border-slate-800/60 px-2 py-0.5 rounded-sm backdrop-blur-xs opacity-0 group-hover/poi:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
                <p className="text-[9px] text-slate-300 font-medium">{poi.name}</p>
                <p className="text-[8px] text-amber-500 font-light">{poi.distance} • {poi.type}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-30">
        {/* Map Type Toggle */}
        <button
          onClick={() => setMapType(mapType === 'luxury' ? 'satellite' : 'luxury')}
          className="p-2.5 bg-slate-950/90 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-amber-500/50 rounded-sm shadow-lg backdrop-blur-sm transition-all duration-300 flex items-center justify-center"
          title="Toggle Map Style"
        >
          <Layers className="w-4 h-4" />
        </button>
        {/* Zoom Controls */}
        <div className="bg-slate-950/90 border border-slate-800 rounded-sm shadow-lg backdrop-blur-sm flex flex-col overflow-hidden">
          <button
            onClick={() => setZoom(Math.min(18, zoom + 1))}
            className="p-2.5 text-slate-300 hover:text-amber-400 hover:bg-slate-900 transition-all border-b border-slate-900 flex items-center justify-center"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(Math.max(12, zoom - 1))}
            className="p-2.5 text-slate-300 hover:text-amber-400 hover:bg-slate-900 transition-all flex items-center justify-center"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Compass / Branding */}
      <div className="absolute bottom-4 left-4 z-30 flex items-center gap-3 bg-slate-950/90 border border-slate-800 px-3 py-2 rounded-sm shadow-lg backdrop-blur-sm">
        <Compass className="w-5 h-5 text-amber-500 animate-spin duration-10000" />
        <div className="text-left">
          <span className="block text-[8px] tracking-[0.2em] text-amber-500 uppercase font-bold">Aurelia Map Systems</span>
          <span className="block text-[10px] text-slate-300 font-light font-mono">
            {lat.toFixed(4)}° N, {Math.abs(lng).toFixed(4)}° W
          </span>
        </div>
      </div>

      {/* Nearby Amenities / Points of Interest Panel */}
      <div className="absolute bottom-4 right-4 z-30 hidden md:block max-w-[280px] bg-slate-950/95 border border-slate-800/80 p-4 rounded-sm shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-2 border-b border-slate-900 pb-2 mb-2.5">
          <Navigation className="w-4 h-4 text-amber-500" />
          <h4 className="text-[11px] uppercase tracking-[0.15em] text-white font-bold">Premium Locations</h4>
        </div>
        <div className="flex flex-col gap-2">
          {pois.map((poi) => (
            <div key={poi.name} className="flex justify-between items-center text-xs">
              <span className="text-slate-300 font-light line-clamp-1 pr-2">{poi.name}</span>
              <span className="text-amber-500 font-mono text-[10px] shrink-0 font-medium">{poi.distance}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Satellite Mode Watermark */}
      {mapType === 'satellite' && (
        <div className="absolute top-4 left-4 z-30 bg-emerald-950/80 border border-emerald-800/50 px-2.5 py-1 rounded-sm text-[9px] text-emerald-400 tracking-wider uppercase font-semibold flex items-center gap-1.5 backdrop-blur-xs">
          <Sparkles className="w-3 h-3" />
          Satellite Vector Render
        </div>
      )}
    </div>
  );
};
