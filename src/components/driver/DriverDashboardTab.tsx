import React from 'react';
import { useApp } from '../../context/AppContext';
import { STATUS_CONFIG } from '../../data/initialData';
import { Wallet, Receipt, Clock, CheckCircle2, MapPin, Truck } from 'lucide-react';

export const DriverDashboardTab: React.FC = () => {
  const { currentDriver, checkIns, advances, expenses } = useApp();

  const myCheckIns = checkIns.filter(c => c.driverId === currentDriver?.id);
  const myAdvances = advances.filter(a => a.driverId === currentDriver?.id);
  const myExpenses = expenses.filter(e => e.driverId === currentDriver?.id);

  const totalAdvanceApproved = myAdvances
    .filter(a => a.status === 'approved')
    .reduce((sum, a) => sum + a.amount, 0);

  const totalAdvancePending = myAdvances
    .filter(a => a.status === 'pending')
    .reduce((sum, a) => sum + a.amount, 0);

  const totalExpenseApproved = myExpenses
    .filter(e => e.status === 'approved')
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpensePending = myExpenses
    .filter(e => e.status === 'pending')
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-5">
      {/* Stat Summaries Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Advance Money Total */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
            <Wallet className="w-4 h-4 text-emerald-600" />
            <span>ยอดเงินเบิกอนุมัติ</span>
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono">
            ฿{totalAdvanceApproved.toLocaleString()}
          </div>
          <div className="text-[11px] text-amber-600 font-medium pt-1">
            รออนุมัติ: ฿{totalAdvancePending.toLocaleString()}
          </div>
        </div>

        {/* Expense Total */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
            <Receipt className="w-4 h-4 text-blue-600" />
            <span>ยอดค่าใช้จ่ายอนุมัติ</span>
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono">
            ฿{totalExpenseApproved.toLocaleString()}
          </div>
          <div className="text-[11px] text-amber-600 font-medium pt-1">
            รออนุมัติ: ฿{totalExpensePending.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Driver info card */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs text-blue-400 font-semibold border-b border-slate-800 pb-2">
          <span>ข้อมูลประจำรถและศูนย์ปฏิบัติการ</span>
          <Truck className="w-4 h-4" />
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <div className="text-slate-400">ชื่อคนขับ:</div>
            <div className="font-bold text-white font-['Kanit']">{currentDriver?.name}</div>
          </div>
          <div>
            <div className="text-slate-400">ทะเบียนรถ 10 ล้อ:</div>
            <div className="font-bold text-blue-300 font-mono">{currentDriver?.truckPlate}</div>
          </div>
          <div>
            <div className="text-slate-400">ยี่ห้อ/รุ่นรถ:</div>
            <div className="text-slate-200">{currentDriver?.truckModel}</div>
          </div>
          <div>
            <div className="text-slate-400">แพลนท์ประจำ:</div>
            <div className="text-slate-200">{currentDriver?.plantName}</div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
          <Clock className="w-4 h-4 text-blue-600" />
          <span>ประวัติกิจกรรมเช็คอินตำแหน่งย้อนหลัง</span>
        </h3>

        {myCheckIns.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs">
            ยังไม่มีประวัติการเช็คอิน
          </div>
        ) : (
          <div className="relative pl-6 space-y-4 border-l-2 border-slate-200 ml-2">
            {myCheckIns.map((chk) => {
              const cfg = STATUS_CONFIG[chk.statusType];
              return (
                <div key={chk.id} className="relative group">
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded-md font-bold text-[11px] ${cfg?.text}`}>
                        {cfg?.icon} {cfg?.label}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(chk.timestamp).toLocaleString('th-TH')}
                      </span>
                    </div>

                    <div className="text-slate-700 font-medium flex items-center gap-1 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{chk.addressName || 'พิกัด GPS'}</span>
                    </div>

                    {chk.note && (
                      <div className="text-[11px] text-slate-500 bg-white p-2 rounded-lg border border-slate-100 italic">
                        "{chk.note}"
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
