import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STATUS_CONFIG } from '../../data/initialData';
import { Truck, MapPin, RefreshCw, Navigation, Phone } from 'lucide-react';
import L from 'leaflet';

export const MapView: React.FC = () => {
  const { drivers } = useApp();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Bangkok center fallback
    const defaultLat = 13.7563;
    const defaultLng = 100.5018;

    const map = L.map(mapContainerRef.current, {
      center: [defaultLat, defaultLng],
      zoom: 10,
      zoomControl: true
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Render / Update truck driver markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing markers
    Object.values(markersRef.current).forEach((marker: L.Marker) => marker.remove());
    markersRef.current = {};

    const bounds: L.LatLngBounds = L.latLngBounds([]);
    let hasValidCoords = false;

    drivers.forEach(driver => {
      const loc = driver.lastLocation;
      if (loc && loc.latitude && loc.longitude) {
        hasValidCoords = true;
        const statusCfg = loc.statusType ? STATUS_CONFIG[loc.statusType] : null;
        
        // Custom HTML marker for 10-wheeler truck
        const customIcon = L.divIcon({
          className: 'custom-truck-pin',
          html: `
            <div style="
              background-color: ${loc.statusType === 'left_plant' ? '#f59e0b' : loc.statusType === 'arrived_site' ? '#10b981' : loc.statusType === 'left_site' ? '#a855f7' : '#3b82f6'};
              color: white;
              padding: 6px 10px;
              border-radius: 12px;
              font-family: 'Kanit', sans-serif;
              font-size: 11px;
              font-weight: bold;
              box-shadow: 0 4px 10px rgba(0,0,0,0.3);
              border: 2px solid white;
              white-space: nowrap;
              display: flex;
              align-items: center;
              gap: 4px;
            ">
              <span>🚚 ${driver.truckPlate.split(' ')[0]}</span>
            </div>
          `,
          iconSize: [110, 36],
          iconAnchor: [55, 18]
        });

        const marker = L.marker([loc.latitude, loc.longitude], { icon: customIcon }).addTo(map);

        const popupContent = `
          <div style="font-family: 'Prompt', sans-serif; min-width: 200px; padding: 4px;">
            <div style="font-family: 'Kanit', sans-serif; font-weight: bold; font-size: 14px; color: #0f172a;">
              ${driver.name}
            </div>
            <div style="color: #2563eb; font-weight: bold; font-size: 12px; font-family: monospace;">
              ทะเบียน: ${driver.truckPlate}
            </div>
            <div style="font-size: 11px; color: #475569; margin-top: 4px;">
              รุ่น: ${driver.truckModel}
            </div>
            <div style="font-size: 11px; color: #475569;">
              โทร: ${driver.phone}
            </div>
            <hr style="margin: 6px 0; border: none; border-top: 1px solid #e2e8f0;" />
            <div style="font-size: 11px; font-weight: bold; color: #1e293b;">
              สถานะล่าสุด: ${statusCfg ? statusCfg.label : 'ไม่มีข้อมูล'}
            </div>
            <div style="font-size: 10px; color: #64748b; margin-top: 2px;">
              ${loc.addressName || 'พิกัด GPS'}
            </div>
            <div style="font-size: 10px; color: #94a3b8; margin-top: 4px;">
              เวลา: ${new Date(loc.updatedAt).toLocaleString('th-TH')}
            </div>
          </div>
        `;

        marker.bindPopup(popupContent);
        markersRef.current[driver.id] = marker;
        bounds.extend([loc.latitude, loc.longitude]);
      }
    });

    if (hasValidCoords && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }
  }, [drivers]);

  // Focus on selected driver
  const handleSelectDriver = (driverId: string) => {
    setSelectedDriverId(driverId);
    const driver = drivers.find(d => d.id === driverId);
    if (driver && driver.lastLocation && mapInstanceRef.current) {
      const { latitude, longitude } = driver.lastLocation;
      mapInstanceRef.current.setView([latitude, longitude], 14, { animate: true });
      const marker = markersRef.current[driverId];
      if (marker) {
        marker.openPopup();
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Map Header */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <Navigation className="w-5 h-5 text-blue-600" />
            <span>แผนที่ติดตามพิกัด GPS รถ 10 ล้อ Real-time</span>
          </h2>
          <p className="text-xs text-slate-500">
            แสดงตำแหน่งล่าสุดของรถทุกคันแยกตามสีสถานะการเช็คอิน
          </p>
        </div>

        {/* Legend pills */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <div key={key} className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${cfg.text} border border-slate-200 flex items-center gap-1`}>
              <span>{cfg.icon}</span>
              <span>{cfg.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Map + Driver List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Interactive Map Container */}
        <div className="lg:col-span-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-hidden h-[500px] relative">
          <div ref={mapContainerRef} className="w-full h-full rounded-xl z-0" />
        </div>

        {/* Drivers Quick Sidebar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3 h-[500px] overflow-y-auto">
          <h3 className="text-sm font-bold text-slate-900 font-['Kanit'] flex items-center justify-between border-b pb-2">
            <span>รายชื่อคนขับ ({drivers.length} คน)</span>
            <Truck className="w-4 h-4 text-slate-400" />
          </h3>

          <div className="space-y-2">
            {drivers.map((driver) => {
              const loc = driver.lastLocation;
              const statusCfg = loc?.statusType ? STATUS_CONFIG[loc.statusType] : null;
              const isSelected = selectedDriverId === driver.id;

              return (
                <button
                  key={driver.id}
                  id={`map-driver-select-${driver.id}`}
                  onClick={() => handleSelectDriver(driver.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/80 shadow-sm ring-1 ring-blue-500'
                      : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs font-['Kanit']">
                      {driver.name}
                    </span>
                    <span className="text-[10px] font-mono bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-semibold">
                      {driver.truckPlate.split(' ')[0]}
                    </span>
                  </div>

                  <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <span>{driver.phone}</span>
                  </div>

                  {statusCfg ? (
                    <div className="mt-2 pt-1.5 border-t border-slate-200/60 flex items-center justify-between text-[10px]">
                      <span className={`px-2 py-0.5 rounded-md font-semibold ${statusCfg.text}`}>
                        {statusCfg.icon} {statusCfg.label}
                      </span>
                      <span className="text-slate-400">
                        {new Date(loc.updatedAt).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.
                      </span>
                    </div>
                  ) : (
                    <div className="text-[10px] text-slate-400 mt-1">ยังไม่มีพิกัดล่าสุด</div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
