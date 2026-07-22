import React from 'react';
import { useApp } from '../../context/AppContext';
import { Download, FileSpreadsheet, BarChart2, DollarSign, Wallet, Receipt, Users } from 'lucide-react';

export const ReportsExport: React.FC = () => {
  const { exportDataCSV, drivers, checkIns, advances, expenses } = useApp();

  const totalAdvanceApproved = advances
    .filter(a => a.status === 'approved')
    .reduce((sum, a) => sum + a.amount, 0);

  const totalExpenseApproved = expenses
    .filter(e => e.status === 'approved')
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            <span>รายงานสรุปภาพรวม & ปุ่ม Export ข้อมูล</span>
          </h2>
          <p className="text-xs text-slate-500">
            ดาวน์โหลดไฟล์ CSV/Excel สำหรับนำไปใช้งานด้านบัญชีและการบริหารจัดการ
          </p>
        </div>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>จำนวนคนขับทั้งหมด</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {drivers.length} <span className="text-xs font-normal text-slate-500">คน</span>
          </div>
          <div className="text-[11px] text-emerald-600 font-medium pt-1">
            เปิดใช้งาน {drivers.filter(d => d.status === 'active').length} คน
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>ยอดขอเบิกเงินล่วงหน้าอนุมัติ</span>
            <Wallet className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            ฿{totalAdvanceApproved.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-medium pt-1">
            อนุมัติแล้ว {advances.filter(a => a.status === 'approved').length} รายการ
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>ยอดค่าใช้จ่ายอนุมัติ</span>
            <Receipt className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            ฿{totalExpenseApproved.toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-medium pt-1">
            อนุมัติแล้ว {expenses.filter(e => e.status === 'approved').length} รายการ
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>รายการเช็คอินตำแหน่ง</span>
            <BarChart2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 font-mono">
            {checkIns.length} <span className="text-xs font-normal text-slate-500">ครั้ง</span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium pt-1">
            พิกัด GPS อัปเดตล่าสุดวันนี้
          </div>
        </div>
      </div>

      {/* CSV Export Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Export Advances */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              💵
            </div>
            <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
              รายงานการเบิกเงินล่วงหน้า
            </h3>
            <p className="text-xs text-slate-500">
              ส่งออกรายการขอเบิกเงินล่วงหน้า วิธีรับเงิน ธนาคาร/เลขบัญชี และสถานะการอนุมัติ
            </p>
          </div>

          <button
            id="export-advances-csv-btn"
            onClick={() => exportDataCSV('advances')}
            className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all font-['Kanit']"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV เบิกเงินล่วงหน้า</span>
          </button>
        </div>

        {/* Export Expenses */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              🧾
            </div>
            <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
              รายงานใบเสร็จค่าใช้จ่าย
            </h3>
            <p className="text-xs text-slate-500">
              ส่งออกรายการ ค่าน้ำมัน ค่าซ่อมรถ เบี้ยเลี้ยง ยอดเงิน ประเภทการจ่าย และอนุมัติ
            </p>
          </div>

          <button
            id="export-expenses-csv-btn"
            onClick={() => exportDataCSV('expenses')}
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all font-['Kanit']"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV ค่าใช้จ่าย</span>
          </button>
        </div>

        {/* Export Checkins */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              📍
            </div>
            <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
              รายงานประวัติเช็คอิน GPS
            </h3>
            <p className="text-xs text-slate-500">
              ส่งออกข้อมูลเช็คอินเวลา สถานะออกจากแพลนท์ ถึงหน้างาน ละติจูด/ลองจิจูด
            </p>
          </div>

          <button
            id="export-checkins-csv-btn"
            onClick={() => exportDataCSV('checkins')}
            className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all font-['Kanit']"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV ประวัติเช็คอิน</span>
          </button>
        </div>
      </div>
    </div>
  );
};
