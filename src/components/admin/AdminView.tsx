import React, { useState } from 'react';
import { MapView } from './MapView';
import { DriverManagement } from './DriverManagement';
import { ApproveAdvances } from './ApproveAdvances';
import { ApproveExpenses } from './ApproveExpenses';
import { CheckInLogs } from './CheckInLogs';
import { ReportsExport } from './ReportsExport';
import { SalaryPayroll } from './SalaryPayroll';
import { MonthFilterBar } from '../MonthFilterBar';
import { MapPin, Users, Wallet, Receipt, Clock, FileSpreadsheet, Calculator } from 'lucide-react';

export const AdminView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'map' | 'payroll' | 'drivers' | 'advances' | 'expenses' | 'logs' | 'reports'>('map');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
      {/* Month Filter Bar for Admin */}
      <MonthFilterBar />

      {/* Admin Navigation Header Bar */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max text-xs">
          <button
            id="admin-tab-map-btn"
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'map'
                ? "bg-blue-600 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>แผนที่ GPS Real-time</span>
          </button>

          <button
            id="admin-tab-payroll-btn"
            onClick={() => setActiveTab('payroll')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'payroll'
                ? "bg-emerald-600 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>คำนวณเงินเดือน & หักเบิก</span>
          </button>

          <button
            id="admin-tab-drivers-btn"
            onClick={() => setActiveTab('drivers')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'drivers'
                ? "bg-indigo-600 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>จัดการข้อมูลคนขับ</span>
          </button>

          <button
            id="admin-tab-advances-btn"
            onClick={() => setActiveTab('advances')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'advances'
                ? "bg-amber-600 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>อนุมัติการเบิกเงิน</span>
          </button>

          <button
            id="admin-tab-expenses-btn"
            onClick={() => setActiveTab('expenses')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'expenses'
                ? "bg-blue-600 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span>ตรวจสอบค่าใช้จ่าย</span>
          </button>

          <button
            id="admin-tab-logs-btn"
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'logs'
                ? "bg-purple-600 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>ประวัติเช็คอิน</span>
          </button>

          <button
            id="admin-tab-reports-btn"
            onClick={() => setActiveTab('reports')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'reports'
                ? "bg-slate-800 text-white shadow-sm font-['Kanit']"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>รายงาน & Export</span>
          </button>
        </div>
      </div>

      {/* Main Active Tab Content */}
      <div className="min-h-[600px]">
        {activeTab === 'map' && <MapView />}
        {activeTab === 'payroll' && <SalaryPayroll />}
        {activeTab === 'drivers' && <DriverManagement />}
        {activeTab === 'advances' && <ApproveAdvances />}
        {activeTab === 'expenses' && <ApproveExpenses />}
        {activeTab === 'logs' && <CheckInLogs />}
        {activeTab === 'reports' && <ReportsExport />}
      </div>
    </div>
  );
};
