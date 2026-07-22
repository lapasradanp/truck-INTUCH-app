import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckInStatusType } from '../../types';
import { STATUS_CONFIG } from '../../data/initialData';
import { MapPin, Navigation, Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export const CheckInTab: React.FC = () => {
  const { currentDriver, addCheckIn, checkIns } = useApp();
  const [selectedStatus, setSelectedStatus] = useState<CheckInStatusType | null>(null);
  const [note, setNote] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [addressName, setAddressName] = useState<string>('กำลังดึงพิกัด GPS...');
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);

  // Auto fetch location on mount
  useEffect(() => {
    fetchCurrentLocation();
  }, []);

  const fetchCurrentLocation = () => {
    setIsLocating(true);
    setGpsError(null);

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          setCoords({ lat, lng });
          setAddressName(`พิกัด GPS (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
          setIsLocating(false);
        },
        (err) => {
          console.warn('Geolocation fallback used:', err.message);
          // Fallback to Bangkok/Samut Prakan coordinates for smooth demonstration
          const fallbackLat = currentDriver?.lastLocation?.latitude || 13.6682 + (Math.random() - 0.5) * 0.05;
          const fallbackLng = currentDriver?.lastLocation?.longitude || 100.7161 + (Math.random() - 0.5) * 0.05;
          setCoords({ lat: fallbackLat, lng: fallbackLng });
          setAddressName(`พิกัด GPS จำลอง (${fallbackLat.toFixed(4)}, ${fallbackLng.toFixed(4)})`);
          setIsLocating(false);
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      setGpsError('เบราว์เซอร์ไม่รองรับ GPS');
      setIsLocating(false);
    }
  };

  const handleCheckInSubmit = async (statusType: CheckInStatusType) => {
    if (!coords) {
      alert('กรุณารอดึงพิกัด GPS สักครู่');
      return;
    }

    setIsSubmitting(true);
    try {
      await addCheckIn(statusType, note, coords.lat, coords.lng, addressName);
      setSuccessMsg(`เช็คอินสถานะ "${STATUS_CONFIG[statusType].label}" สำเร็จแล้ว!`);
      setSelectedStatus(null);
      setNote('');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (e) {
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter checkins for current driver
  const myCheckIns = checkIns.filter(c => c.driverId === currentDriver?.id);
  const latestCheckIn = myCheckIns[0];

  return (
    <div className="space-[#151] space-y-5">
      {/* Driver Header Card */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-4 rounded-2xl shadow-md border border-slate-700/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-500 bg-slate-700 flex-shrink-0">
            {currentDriver?.avatarUrl ? (
              <img src={currentDriver.avatarUrl} alt={currentDriver.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-lg text-blue-400">
                {currentDriver?.name.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <div className="text-xs text-blue-400 font-medium">ยินดีต้อนรับคนขับ</div>
            <h2 className="text-base font-bold text-white font-['Kanit']">{currentDriver?.name}</h2>
            <div className="text-xs text-slate-300 flex items-center gap-2 mt-0.5">
              <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-md font-mono font-semibold">
                {currentDriver?.truckPlate}
              </span>
              <span className="text-slate-400">{currentDriver?.truckModel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* GPS Location Status Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className={`p-2 rounded-lg ${coords ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
            <MapPin className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <span>ตำแหน่ง GPS ล่าสุด</span>
              {isLocating && <Loader2 className="w-3 h-3 animate-spin text-blue-500" />}
            </div>
            <div className="text-sm font-semibold text-slate-800 truncate font-mono">
              {coords ? `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` : 'ยังไม่ได้ดึงพิกัด'}
            </div>
          </div>
        </div>

        <button
          id="fetch-gps-btn"
          onClick={fetchCurrentLocation}
          disabled={isLocating}
          className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-medium rounded-lg transition-colors border border-blue-200 flex-shrink-0"
        >
          <Navigation className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin' : ''}`} />
          <span>{isLocating ? 'กำลังค้นหา...' : 'ดึงพิกัดใหม่'}</span>
        </button>
      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm flex items-center gap-2.5 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span className="font-medium">{successMsg}</span>
        </div>
      )}

      {/* 4 Big Check-in Buttons Section */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <span>📍 เลือกสถานะเพื่อเช็คอิน</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            กดปุ่มขนาดใหญ่ตามสถานะปัจจุบันเพื่อบันทึกตำแหน่ง GPS ทันที
          </p>
        </div>

        {/* Note input field before button tap */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            หมายเหตุ / รายละเอียดเพิ่มเติม (ถ้ามี):
          </label>
          <input
            id="checkin-note-input"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="เช่น เที่ยวที่ 1 เทปูนเสร็จแล้ว, ติดการจราจรหน้างาน..."
            className="w-[100%] px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-['Prompt']"
          />
        </div>

        {/* 4 Big Touch-friendly Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {Object.entries(STATUS_CONFIG).map(([key, config]) => {
            const statusKey = key as CheckInStatusType;
            return (
              <button
                key={key}
                id={`checkin-btn-${key}`}
                disabled={isSubmitting || isLocating}
                onClick={() => handleCheckInSubmit(statusKey)}
                className={`w-full p-4 rounded-2xl text-white font-['Kanit'] shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-between gap-3 text-left border-b-4 ${config.bg} ${config.border} disabled:opacity-50`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2 bg-white/20 rounded-xl flex-shrink-0">
                    {config.icon}
                  </span>
                  <div>
                    <div className="text-base font-bold tracking-wide">{config.label}</div>
                    <div className="text-xs text-white/80 font-['Prompt'] font-normal line-clamp-1 mt-0.5">
                      {config.description}
                    </div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white">
                  ✓
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Latest Check-in Status summary card */}
      {latestCheckIn && (
        <div className="bg-slate-900 text-slate-100 p-4 rounded-2xl border border-slate-800 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              เช็คอินล่าสุดของท่าน
            </span>
            <span>{new Date(latestCheckIn.timestamp).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })} น.</span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span className="text-2xl">{STATUS_CONFIG[latestCheckIn.statusType]?.icon}</span>
            <div>
              <div className="text-base font-bold text-white font-['Kanit']">
                {STATUS_CONFIG[latestCheckIn.statusType]?.label}
              </div>
              <div className="text-xs text-slate-300">
                {latestCheckIn.addressName || 'พิกัด GPS'}
              </div>
            </div>
          </div>

          {latestCheckIn.note && (
            <div className="mt-2 pt-2 border-t border-slate-800 text-xs text-slate-300 italic">
              "{latestCheckIn.note}"
            </div>
          )}
        </div>
      )}
    </div>
  );
};
