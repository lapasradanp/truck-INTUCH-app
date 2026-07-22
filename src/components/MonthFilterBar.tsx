import React from 'react';
import { Calendar, Filter, ChevronDown, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MONTH_OPTIONS = [
  { value: '2026-07', label: 'กรกฎาคม 2569 (Jul 2026)' },
  { value: '2026-06', label: 'มิถุนายน 2569 (Jun 2026)' },
  { value: '2026-05', label: 'พฤษภาคม 2569 (May 2026)' },
  { value: '2026-04', label: 'เมษายน 2569 (Apr 2026)' },
  { value: '2026-03', label: 'มีนาคม 2569 (Mar 2026)' },
  { value: '2026-02', label: 'กุมภาพันธ์ 2569 (Feb 2026)' },
  { value: '2026-01', label: 'มกราคม 2569 (Jan 2026)' },
  { value: 'all', label: 'แสดงข้อมูลรวมทุกเดือน (All Months)' },
];

export const MonthFilterBar: React.FC = () => {
  const { selectedMonth, setSelectedMonth, checkIns, advances, expenses } = useApp();

  // Helper to filter count
  const filterCountByMonth = (items: { timestamp: string }[]) => {
    if (selectedMonth === 'all') return items.length;
    return items.filter(item => item.timestamp.startsWith(selectedMonth)).length;
  };

  const currentOption = MONTH_OPTIONS.find(m => m.value === selectedMonth) || MONTH_OPTIONS[0];

  return (
    <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-2xl p-4 shadow-md border border-slate-700/80 mb-6 font-['Prompt'] relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute right-0 top-0 w-64 h-full bg-blue-500/10 blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between flex-wrap gap-3 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-blue-300 uppercase tracking-wider flex items-center gap-1 font-['Kanit']">
                <Filter className="w-3.5 h-3.5 text-amber-400" />
                กรองข้อมูลตามเดือน/ปี (Monthly Filter)
              </span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full font-medium">
                รองรับทุกหน้า
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white font-['Kanit'] mt-0.5">
              เลือกเดือนที่ต้องการดูข้อมูล: <span className="text-amber-400">{currentOption.label}</span>
            </h3>
          </div>
        </div>

        {/* Dropdown & Quick Pills */}
        <div className="flex items-center gap-2 flex-wrap ml-auto">
          {/* Quick Pill Buttons */}
          <div className="hidden md:flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/80 text-xs">
            {MONTH_OPTIONS.slice(0, 4).map(opt => (
              <button
                key={opt.value}
                onClick={() => setSelectedMonth(opt.value)}
                className={`px-2.5 py-1 rounded-lg transition-all text-xs font-['Kanit'] ${
                  selectedMonth === opt.value
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                }`}
              >
                {opt.value === 'all' ? 'รวมทั้งหมด' : opt.label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Full Select Dropdown */}
          <div className="relative">
            <select
              id="month-filter-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="appearance-none bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm border border-blue-500/40 rounded-xl pl-3.5 pr-8 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400/30 cursor-pointer font-['Prompt']"
            >
              {MONTH_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value} className="bg-slate-900 text-slate-100">
                  📅 {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Stats Summary for Selected Month */}
      <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-center justify-between flex-wrap gap-3 text-xs text-slate-300">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>เช็คอิน GPS: <strong className="text-white font-mono">{filterCountByMonth(checkIns)}</strong> รายการ</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>การขอเบิกเงิน: <strong className="text-white font-mono">{filterCountByMonth(advances)}</strong> รายการ</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-400" />
            <span>เบิกค่าใช้จ่าย: <strong className="text-white font-mono">{filterCountByMonth(expenses)}</strong> รายการ</span>
          </span>
        </div>

        {selectedMonth !== 'all' && (
          <button
            onClick={() => setSelectedMonth('all')}
            className="text-[11px] text-blue-300 hover:text-white underline font-medium ml-auto"
          >
            ล้างตัวกรอง (แสดงรวมทุกเดือน)
          </button>
        )}
      </div>
    </div>
  );
};
