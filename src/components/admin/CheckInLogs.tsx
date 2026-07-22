import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STATUS_CONFIG } from '../../data/initialData';
import { MapPin, Search, Clock, Truck } from 'lucide-react';

export const CheckInLogs: React.FC = () => {
  const { checkIns } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = checkIns.filter(c => {
    const term = searchTerm.toLowerCase();
    return (
      c.driverName.toLowerCase().includes(term) ||
      c.truckPlate.toLowerCase().includes(term) ||
      (c.addressName || '').toLowerCase().includes(term) ||
      (c.note || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            <span>ประวัติการเช็คอินพิกัด GPS ทั้งหมด (Check-in Logs)</span>
          </h2>
          <p className="text-xs text-slate-500">
            แสดงเวลา สถานะ และพิกัดละติจูด/ลองจิจูดของคนขับทุกคน
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ค้นหาตามชื่อคนขับ, ทะเบียนรถ, สถานที่ หรือหมายเหตุ..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-['Prompt']"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-900 font-['Kanit'] font-bold">
              <tr>
                <th className="p-3.5">วัน-เวลา</th>
                <th className="p-3.5">คนขับ & ทะเบียนรถ</th>
                <th className="p-3.5">สถานะ</th>
                <th className="p-3.5">พิกัด / สถานที่</th>
                <th className="p-3.5">หมายเหตุ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => {
                const cfg = STATUS_CONFIG[log.statusType];
                return (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString('th-TH')}
                    </td>
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900 font-['Kanit']">{log.driverName}</div>
                      <div className="text-[11px] text-blue-600 font-mono font-semibold">{log.truckPlate}</div>
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${cfg?.text}`}>
                        {cfg?.icon} {cfg?.label}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <div className="font-medium text-slate-800 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate max-w-[200px]">{log.addressName || 'พิกัด GPS'}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono">
                        ({log.latitude.toFixed(4)}, {log.longitude.toFixed(4)})
                      </div>
                    </td>
                    <td className="p-3.5 text-slate-600 max-w-[220px]">
                      {log.note || '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
