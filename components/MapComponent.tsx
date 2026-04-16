"use client";
import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34]
});
interface MapProps { lat: number; lng: number; popupText?: string; mapUrl?: string; }
export default function MapComponent({ lat, lng, popupText, mapUrl = 'dark_all' }: MapProps) {
  const container = useRef<HTMLDivElement>(null);
  const mapInst = useRef<L.Map | null>(null);
  const marker = useRef<L.Marker | null>(null);
  useEffect(() => {
    if (!container.current) return;
    if (!mapInst.current) {
      mapInst.current = L.map(container.current, { zoomControl: false }).setView([lat, lng], 13);
      L.tileLayer(`https://{s}.basemaps.cartocdn.com/${mapUrl}/{z}/{x}/{y}{r}.png`, { attribution: '&copy; OSM' }).addTo(mapInst.current);
    }
    mapInst.current.flyTo([lat, lng], 13, { duration: 1 });
    if (marker.current) marker.current.remove();
    marker.current = L.marker([lat, lng], { icon }).addTo(mapInst.current);
    if (popupText) marker.current.bindPopup(`<b>${popupText}</b>`).openPopup();
  }, [lat, lng, popupText, mapUrl]);
  useEffect(() => { return () => { if (mapInst.current) { mapInst.current.remove(); mapInst.current = null; } }; }, []);
  return (
    <div style={{ height: "100%", width: "100%", borderRadius: "1.5rem", overflow: 'hidden', zIndex: 0 }}>
      <div ref={container} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}