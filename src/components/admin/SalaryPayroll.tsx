import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calculator,
  DollarSign,
  Wallet,
  Receipt,
  Users,
  Edit2,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { DriverProfile } from '../../types';

export const SalaryPayroll: React.FC = () => {
  const { drivers, updateDriver, advances, expenses, selectedMonth } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingDriverId, setEditingDriverId] = useState<string | null>(null);
  const [editSalaryInput, setEditSalaryInput] = useState<string>('');
  const [expandedDriverId, setExpandedDriverId] = useState<string | null>(null);

  // Helper to calculate totals for a driver (respecting selectedMonth filter)
  const getDriverSalarySummary = (driverId: string, baseSalary = 20000) => {
    // Approved advances (deducted from salary)
    const approvedAdvances = advances.filter(
      a => a.driverId === driverId &&
        a.status === 'approved' &&
        (selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth))
    );
    const totalAdvanceDeduction = approvedAdvances.reduce((sum, a) => sum + a.amount, 0);

    // Approved out-of-pocket expenses (reimbursed to driver)
    const approvedOutofPocket = expenses.filter(
      e => e.driverId === driverId &&
        e.paymentType === 'out_of_pocket' &&
        e.status === 'approved' &&
        (selectedMonth === 'all' || e.timestamp.startsWith(selectedMonth))
    );
    const totalReimbursement = approvedOutofPocket.reduce((sum, e) => sum + e.amount, 0);

    // Pending advances (for warning)
    const pendingAdvances = advances.filter(
      a => a.driverId === driverId &&
        a.status === 'pending' &&
        (selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth))
    );
    const totalPendingAdvance = pendingAdvances.reduce((sum, a) => sum + a.amount, 0);

    // Net salary
    const netSalary = baseSalary - totalAdvanceDeduction + totalReimbursement;

    return {
      baseSalary,
      approvedAdvances,
      totalAdvanceDeduction,
      approvedOutofPocket,
      totalReimbursement,
      pendingAdvances,
      totalPendingAdvance,
      netSalary
    };
  };

  const filteredDrivers = drivers.filter(
    d =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.truckPlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.plantName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Global aggregate stats
  const totalBaseSalaryAll = drivers.reduce((sum, d) => sum + (d.baseSalary || 20000), 0);
  const totalApprovedAdvancesAll = advances
    .filter(a => a.status === 'approved' && (selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth)))
    .reduce((sum, a) => sum + a.amount, 0);
  const totalReimbursementsAll = expenses
    .filter(e => e.paymentType === 'out_of_pocket' && e.status === 'approved' && (selectedMonth === 'all' || e.timestamp.startsWith(selectedMonth)))
    .reduce((sum, e) => sum + e.amount, 0);
  const totalNetSalaryAll = totalBaseSalaryAll - totalApprovedAdvancesAll + totalReimbursementsAll;

  const handleSaveSalary = (driver: DriverProfile) => {
    const parsed = parseFloat(editSalaryInput);
    if (!isNaN(parsed) && parsed >= 0) {
      updateDriver({
        ...driver,
        baseSalary: parsed
      });
    }
    setEditingDriverId(null);
  };

  const exportSalaryCSV = () => {
    const headers = [
      'รหัสคนขับ',
      'ชื่อ-นามสกุล',
      'ทะเบียนรถ',
      'แพลนท์ประจำ',
      'เงินเดือนตั้งต้น (บาท)',
      'หักเบิกเงินล่วงหน้า (บาท)',
      'บวกคืนสำรองจ่าย (บาท)',
      'เงินเดือนสุทธิคงเหลือ (บาท)',
      'สถานะเบิกค้างอนุมัติ (บาท)'
    ];

    const rows = drivers.map(d => {
      const summary = getDriverSalarySummary(d.id, d.baseSalary || 20000);
      return [
        d.id,
        `"${d.name}"`,
        `"${d.truckPlate}"`,
        `"${d.plantName}"`,
        summary.baseSalary,
        summary.totalAdvanceDeduction,
        summary.totalReimbursement,
        summary.netSalary,
        summary.totalPendingAdvance
      ];
    });

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `report_driver_salary_payroll_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5 font-['Prompt']">
      {/* Header Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            <span>คำนวณเงินเดือนคนขับ & รายการหักเงินเบิก (Driver Payroll & Deductions)</span>
          </h2>
          <p className="text-xs text-slate-500">
            คำนวณเงินเดือนสุทธิหลังหักเบิกเงินล่วงหน้าอนุมัติ และบวกคืนค่าใช้จ่ายสำรองจ่ายเอง
          </p>
        </div>

        <button
          id="export-salary-payroll-btn"
          onClick={exportSalaryCSV}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-sm transition-all font-['Kanit']"
        >
          <Download className="w-4 h-4" />
          <span>Export รายงานเงินเดือน CSV</span>
        </button>
      </div>

      {/* Global Salary Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>ยอดรวมเงินเดือนตั้งต้น ({drivers.length} คน)</span>
            <DollarSign className="w-4 h-4 text-slate-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            ฿{totalBaseSalaryAll.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400">เฉลี่ย ฿{(totalBaseSalaryAll / (drivers.length || 1)).toLocaleString(undefined, { maximumFractionDigits: 0 })} / คน</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-amber-200 bg-amber-50/30 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-amber-700 font-medium">
            <span>รวมหักเบิกเงินล่วงหน้า</span>
            <Wallet className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold text-amber-900 font-mono">
            -฿{totalApprovedAdvancesAll.toLocaleString()}
          </div>
          <p className="text-[11px] text-amber-600">หักจากเงินเดือนสะสมเดือนนี้</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-indigo-200 bg-indigo-50/30 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-indigo-700 font-medium">
            <span>รวมบวกคืนสำรองจ่ายเอง</span>
            <Receipt className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-indigo-900 font-mono">
            +฿{totalReimbursementsAll.toLocaleString()}
          </div>
          <p className="text-[11px] text-indigo-600">จ่ายคืนให้คนขับตามใบเสร็จ</p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-300 bg-emerald-50/40 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-emerald-800 font-medium">
            <span>รวมเงินเดือนสุทธิที่ต้องจ่าย</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-900 font-mono">
            ฿{totalNetSalaryAll.toLocaleString()}
          </div>
          <p className="text-[11px] text-emerald-700 font-medium">ยอดเงินสุทธิสั่งจ่ายประจำเดือน</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="payroll-search-input"
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="ค้นหาตามชื่อคนขับ ทะเบียนรถ หรือแพลนท์..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          แสดงรายการ {filteredDrivers.length} / {drivers.length} รายชื่อ
        </div>
      </div>

      {/* Driver Payroll Table Cards */}
      <div className="space-y-3">
        {filteredDrivers.map(driver => {
          const summary = getDriverSalarySummary(driver.id, driver.baseSalary || 20000);
          const isEditing = editingDriverId === driver.id;
          const isExpanded = expandedDriverId === driver.id;

          return (
            <div
              key={driver.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:border-slate-300 transition-all"
            >
              <div className="p-4 sm:p-5 flex items-center justify-between gap-4 flex-wrap">
                {/* Driver Info */}
                <div className="flex items-center gap-3.5 min-w-[240px]">
                  <img
                    src={driver.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={driver.name}
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 shadow-sm"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
                        {driver.name}
                      </h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono font-medium">
                        {driver.truckPlate}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                      <span>{driver.plantName}</span>
                      <span>•</span>
                      <span>{driver.phone}</span>
                    </p>
                  </div>
                </div>

                {/* Payroll Numbers Breakdown */}
                <div className="flex items-center gap-4 sm:gap-6 flex-wrap font-mono text-xs">
                  {/* Base Salary */}
                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-400 font-['Prompt'] block">เงินเดือนตั้งต้น</span>
                    {isEditing ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editSalaryInput}
                          onChange={e => setEditSalaryInput(e.target.value)}
                          className="w-24 px-2 py-1 border border-blue-500 rounded text-xs bg-blue-50 text-slate-900 font-mono font-bold"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSaveSalary(driver)}
                          className="p-1 bg-emerald-600 text-white rounded hover:bg-emerald-700"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-slate-800 font-bold text-sm">
                        <span>฿{summary.baseSalary.toLocaleString()}</span>
                        <button
                          onClick={() => {
                            setEditingDriverId(driver.id);
                            setEditSalaryInput((driver.baseSalary || 20000).toString());
                          }}
                          className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                          title="แก้ไขเงินเดือนตั้งต้น"
                        >
                          <Edit2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Advance Deduction */}
                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-400 font-['Prompt'] block">หักเบิกเงินอนุมัติ</span>
                    <div className="text-amber-600 font-bold text-sm">
                      -฿{summary.totalAdvanceDeduction.toLocaleString()}
                    </div>
                  </div>

                  {/* Out of Pocket Reimbursement */}
                  <div className="space-y-1">
                    <span className="text-[11px] text-slate-400 font-['Prompt'] block">บวกคืนสำรองจ่าย</span>
                    <div className="text-indigo-600 font-bold text-sm">
                      +฿{summary.totalReimbursement.toLocaleString()}
                    </div>
                  </div>

                  {/* Net Payable Salary */}
                  <div className="space-y-1 pl-2 border-l border-slate-200">
                    <span className="text-[11px] text-emerald-700 font-bold font-['Prompt'] block">เงินเดือนสุทธิ</span>
                    <div className="text-emerald-600 font-extrabold text-base">
                      ฿{summary.netSalary.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Expand detail button */}
                <button
                  onClick={() => setExpandedDriverId(isExpanded ? null : driver.id)}
                  className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 transition-all font-['Kanit']"
                >
                  <span>รายละเอียดหัก/คืน</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Pending Advance Notification Banner */}
              {summary.totalPendingAdvance > 0 && (
                <div className="bg-amber-50 px-5 py-2 border-t border-amber-100 text-amber-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    มีรายการขอเบิกเงินล่วงหน้ารอตรวจสอบ <strong>฿{summary.totalPendingAdvance.toLocaleString()}</strong> (ยังไม่ได้หักออกจากเงินเดือนสุทธิ จนกว่าแอดมินจะอนุมัติ)
                  </span>
                </div>
              )}

              {/* Detailed Breakdown Accordion */}
              {isExpanded && (
                <div className="bg-slate-50 p-4 sm:p-5 border-t border-slate-200 space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
                    {/* Itemized Advances List */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <h4 className="font-bold text-slate-900 font-['Kanit'] flex items-center gap-1.5">
                          <Wallet className="w-4 h-4 text-amber-600" />
                          <span>รายการเบิกเงินล่วงหน้าทั้งหมด</span>
                        </h4>
                        <span className="text-slate-500 font-mono">
                          รวมอนุมัติ ฿{summary.totalAdvanceDeduction.toLocaleString()}
                        </span>
                      </div>

                      {summary.approvedAdvances.length === 0 ? (
                        <p className="text-slate-400 text-center py-3">ไม่มีรายการเบิกเงินล่วงหน้าที่อนุมัติ</p>
                      ) : (
                        <div className="space-y-2">
                          {summary.approvedAdvances.map(item => (
                            <div key={item.id} className="p-2.5 rounded-lg bg-amber-50/60 border border-amber-100 flex items-center justify-between">
                              <div>
                                <p className="font-bold text-slate-800">{item.reason}</p>
                                <p className="text-[11px] text-slate-500 mt-0.5">
                                  {new Date(item.timestamp).toLocaleString('th-TH')} • {item.paymentMethod === 'transfer' ? 'โอนเงิน' : 'เงินสด'}
                                </p>
                              </div>
                              <div className="text-right">
                                <span className="font-bold font-mono text-amber-700 text-sm">-฿{item.amount.toLocaleString()}</span>
                                <span className="block text-[10px] text-emerald-600 font-medium">อนุมัติแล้ว</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Itemized Out-of-pocket Reimbursements */}
                    <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <h4 className="font-bold text-slate-900 font-['Kanit'] flex items-center gap-1.5">
                          <Receipt className="w-4 h-4 text-indigo-600" />
                          <span>รายการสำรองจ่ายเอง (บวกคืนคนขับ)</span>
                        </h4>
                        <span className="text-slate-500 font-mono">
                          รวมบวกคืน ฿{summary.totalReimbursement.toLocaleString()}
                        </span>
                      </div>

                      {summary.approvedOutofPocket.length === 0 ? (
                        <p className="text-slate-400 text-center py-3">ไม่มีรายการสำรองจ่ายเองที่อนุมัติ</p>
                      ) : (
                        <div className="space-y-2">
                          {summary.approvedOutofPocket.map(item => (
                            <div key={item.id} className="p-2.5 rounded-lg bg-indigo-50/60 border border-indigo-100 flex items-center justify-between">
                              <div>
                                <p className="font-bold text-slate-800">{item.note || item.category}</p>
                                <p className="text-[11px] text-slate-500 mt-0.5">
                                  {new Date(item.timestamp).toLocaleString('th-TH')}
                                </p>
                              </div>
                              <div className="text-right">
                                <span className="font-bold font-mono text-indigo-700 text-sm">+฿{item.amount.toLocaleString()}</span>
                                <span className="block text-[10px] text-emerald-600 font-medium">อนุมัติคืนเงิน</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Summary Math Statement Line */}
                  <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        สรุปการคำนวณเงินเดือน: <strong>฿{summary.baseSalary.toLocaleString()}</strong> (ตั้งต้น) - <strong>฿{summary.totalAdvanceDeduction.toLocaleString()}</strong> (เบิก) + <strong>฿{summary.totalReimbursement.toLocaleString()}</strong> (คืนจ่ายเอง)
                      </span>
                    </div>
                    <div className="font-bold text-sm font-mono text-emerald-800">
                      สุทธิ = ฿{summary.netSalary.toLocaleString()} บาท
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
