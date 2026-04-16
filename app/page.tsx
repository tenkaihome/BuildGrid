

"use client";
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Search, MapPin, Globe, Server, Crosshair, LocateFixed, Coffee, X, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const MapComponent = dynamic(() => import('@/components/MapComponent'), { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center animate-pulse">Loading Map...</div> });

interface IPData { ip: string; city: string; region: string; country_name: string; latitude: number; longitude: number; org: string; asn: string; error?: boolean; reason?: string; }
export default function Home() {
  const [ipData, setIpData] = useState<IPData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);

  const fetchIPInfo = async (ip: string = "") => {
    setLoading(true); setErrorMsg("");
    try {
      const url = ip ? `/api/ip?ip=${ip}` : '/api/ip';
      const response = await fetch(url);
      const data = await response.json();
      if (data.error) { setErrorMsg(data.reason || "Target not found."); setIpData(null); } 
      else { setIpData(data); }
    } catch (err) { setErrorMsg("Network anomaly."); } 
    finally { setLoading(false); }
  };
  useEffect(() => { fetchIPInfo(); }, []);
  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); if (searchQuery.trim()) fetchIPInfo(searchQuery.trim()); else fetchIPInfo(); };

  return (
    <main className="min-h-screen bg-[#111] p-4 flex flex-col font-mono text-yellow-400">
      {isDonateModalOpen && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
    <div className="bg-slate-900 border border-yellow-500/50 rounded-3xl p-6 shadow-2xl relative max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
      <button onClick={() => setIsDonateModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1 rounded-full"><X className="w-5 h-5" /></button>
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 bg-[#ffdd00]/10 rounded-full flex items-center justify-center mb-4"><Coffee className="w-7 h-7 text-[#ffdd00]" /></div>
        <h3 className="text-2xl font-black text-white mb-2">Buy me a coffee</h3>
        <p className="text-sm text-slate-400 mb-6 font-medium">Support the project and keep the geospatial data flowing.</p>
        <div className="p-3 bg-white rounded-2xl mb-6 shadow-[0_0_20px_rgba(255,221,0,0.15)] flex flex-col items-center gap-2">
          <Image unoptimized src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://buymeacoffee.com/trong" alt="Donate" width={200} height={200} className="rounded-xl" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Scan to support</span>
        </div>
        <a href="https://buymeacoffee.com/trong" target="_blank" rel="noreferrer" className="w-full py-4 bg-[#ffdd00] hover:bg-[#ffc800] text-black font-extrabold rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
          buymeacoffee.com/trong <ExternalLink className="w-4 h-4 text-black/80" />
        </a>
      </div>
    </div>
  </div>
)}
      <div className="border-4 border-yellow-400 p-4 mb-4 flex justify-between items-center bg-black">
        <div className="flex items-center gap-4"><div className="bg-yellow-400 p-1"><Image src="/logo.png" alt="L" width={48} height={48} /></div><h1 className="text-4xl font-bold uppercase">BUILD_GRID</h1></div>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input type="text" className="border-4 border-yellow-400 bg-black text-yellow-400 px-4 py-2 outline-none uppercase w-64" placeholder="IP_ADDRESS" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} />
          <button type="submit" className="bg-yellow-400 text-black border-4 border-yellow-400 font-bold px-4 py-2 hover:bg-black hover:text-yellow-400">LOCATE</button>
        </form>
        <button onClick={()=>setIsDonateModalOpen(true)} className="bg-black text-yellow-400 border-4 border-yellow-400 px-4 py-2 font-bold flex gap-2"><Coffee className="w-5 h-5"/> SUPPORT</button>
      </div>
      <div className="flex-1 flex flex-col md:flex-row gap-4 h-[calc(100vh-140px)]">
        <div className="w-full md:w-1/3 border-4 border-yellow-400 bg-black p-6 flex flex-col gap-6 overflow-y-auto">
          <h2 className="text-2xl font-black border-b-4 border-yellow-400 pb-2">TELEMETRY_DATA</h2>
          {loading ? <div>LOADING_MODULE...</div> : ipData ? (
             <div className="flex flex-col gap-4">
               <div><p className="opacity-50">TARGET_IP</p><p className="text-3xl font-bold">{ipData.ip}</p></div>
               <div><p className="opacity-50">LAT / LNG</p><p className="text-xl font-bold">{ipData.latitude?.toFixed(4)} / {ipData.longitude?.toFixed(4)}</p></div>
               <div><p className="opacity-50">ZONE</p><p className="text-xl font-bold">{ipData.city}, {ipData.country_name}</p></div>
               <div><p className="opacity-50">PROVIDER</p><p className="text-xl font-bold">{ipData.org}</p></div>
             </div>
          ) : <div>NO_DATA_FOUND</div>}
        </div>
        <div className="flex-1 border-4 border-yellow-400 bg-black p-1 relative">
          {ipData && ipData.latitude ? <MapComponent lat={ipData.latitude} lng={ipData.longitude} popupText={ipData.ip} mapUrl="light_nolabels"/> : <div className="absolute inset-0 flex items-center justify-center font-bold text-4xl opacity-20">GRID_EMPTY</div>}
          <div className="absolute inset-0 pointer-events-none" style={{backgroundImage: 'linear-gradient(#facc15 1px, transparent 1px), linear-gradient(90deg, #facc15 1px, transparent 1px)', backgroundSize: '100px 100px', opacity: 0.1, zIndex: 100}}></div>
        </div>
      </div>
    </main>
  );
}