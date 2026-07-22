import React, { useState } from 'react';
import { CheckInTab } from './CheckInTab';
import { AdvanceRequestTab } from './AdvanceRequestTab';
import { ExpenseClaimTab } from './ExpenseClaimTab';
import { DriverDashboardTab } from './DriverDashboardTab';
import { DriverProfileTab } from './DriverProfileTab';
import { MonthFilterBar } from '../MonthFilterBar';
import { MapPin, Wallet, Receipt, BarChart3, User } from 'lucide-react';

export const DriverView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'checkin' | 'advance' | 'expense' | 'dashboard' | 'profile'>('checkin');

  return (
    <div className="max-w-md mx-auto pb-24 px-3 sm:px-0 pt-3">
      {/* Month Filter Bar for Driver */}
      <MonthFilterBar />

      {/* Active Tab View Content */}
      <div className="min-h-[500px]">
        {activeTab === 'checkin' && <CheckInTab />}
        {activeTab === 'advance' && <AdvanceRequestTab />}
        {activeTab === 'expense' && <ExpenseClaimTab />}
        {activeTab === 'dashboard' && <DriverDashboardTab />}
        {activeTab === 'profile' && <DriverProfileTab />}
      </div>

      {/* Touch-Friendly Bottom Mobile Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 shadow-2xl z-50 px-2 py-2">
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1 text-center">
          <button
            id="tab-checkin-btn"
            onClick={() => setActiveTab('checkin')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
              activeTab === 'checkin'
                ? 'text-blue-400 bg-blue-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MapPin className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-['Kanit']">เช็คอิน</span>
          </button>

          <button
            id="tab-advance-btn"
            onClick={() => setActiveTab('advance')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
              activeTab === 'advance'
                ? 'text-emerald-400 bg-emerald-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Wallet className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-['Kanit']">ขอเบิกเงิน</span>
          </button>

          <button
            id="tab-expense-btn"
            onClick={() => setActiveTab('expense')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
              activeTab === 'expense'
                ? 'text-indigo-400 bg-indigo-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Receipt className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-['Kanit']">ค่าใช้จ่าย</span>
          </button>

          <button
            id="tab-dashboard-btn"
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
              activeTab === 'dashboard'
                ? 'text-amber-400 bg-amber-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-['Kanit']">สรุปยอด</span>
          </button>

          <button
            id="tab-profile-btn"
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all ${
              activeTab === 'profile'
                ? 'text-cyan-400 bg-cyan-500/10 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-['Kanit']">โปรไฟล์</span>
          </button>
        </div>
      </div>
    </div>
  );
};
