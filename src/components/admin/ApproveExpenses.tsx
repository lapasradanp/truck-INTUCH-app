import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ApprovalStatus } from '../../types';
import { Receipt, CheckCircle, XCircle, Clock, Check, X, Eye, Image as ImageIcon } from 'lucide-react';

export const ApproveExpenses: React.FC = () => {
  const { expenses, reviewExpense, selectedMonth } = useApp();
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selectedExpId, setSelectedExpId] = useState<string | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState<string>('');
  const [activeImageZoom, setActiveImageZoom] = useState<string | null>(null);

  const categoryLabels: Record<string, string> = {
    fuel: 'ค่าน้ำมันเชื้อเพลิง ⛽',
    repair: 'ค่าซ่อมบำรุงรถ 🔧',
    tire: 'ค่าเปลี่ยนยาง/ปะยาง 🛞',
    equipment: 'ค่าเบิกอุปกรณ์ 🛠️',
    allowance: 'เบี้ยเลี้ยง/ค่าอาหาร 🍱',
    other: 'ค่าใช้จ่ายอื่นๆ 🧾'
  };

  const filteredExpenses = expenses.filter(e => {
    const monthMatch = selectedMonth === 'all' || e.timestamp.startsWith(selectedMonth);
    if (!monthMatch) return false;
    if (statusFilter === 'all') return true;
    return e.status === statusFilter;
  });

  const handleReview = (id: string, status: ApprovalStatus) => {
    reviewExpense(id, status, adminNoteInput);
    setSelectedExpId(null);
    setAdminNoteInput('');
  };

  const totalPendingAmount = expenses
    .filter(e => e.status === 'pending')
    .reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <Receipt className="w-5 h-5 text-blue-600" />
            <span>ตรวจสอบและอนุมัติใบเสร็จค่าใช้จ่าย (Expense Claims)</span>
          </h2>
          <p className="text-xs text-slate-500">
            ตรวจสอบรูปใบเสร็จค่าน้ำมัน ค่าซ่อมรถ ค่าเบี้ยเลี้ยง และอนุมัติการจ่ายเงิน
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded-xl text-right">
          <div className="text-[10px] text-blue-800 font-medium">ยอดเบิกค่าใช้จ่ายรออนุมัติรวม</div>
          <div className="text-lg font-bold text-blue-700 font-mono">
            ฿{totalPendingAmount.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-medium">
        <button
          onClick={() => setStatusFilter('pending')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            statusFilter === 'pending'
              ? 'bg-amber-500 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          รออนุมัติ ({expenses.filter(e => e.status === 'pending').length})
        </button>

        <button
          onClick={() => setStatusFilter('approved')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            statusFilter === 'approved'
              ? 'bg-emerald-600 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          อนุมัติแล้ว ({expenses.filter(e => e.status === 'approved').length})
        </button>

        <button
          onClick={() => setStatusFilter('rejected')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            statusFilter === 'rejected'
              ? 'bg-red-600 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          ปฏิเสธ ({expenses.filter(e => e.status === 'rejected').length})
        </button>

        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3 py-1.5 rounded-xl transition-all ${
            statusFilter === 'all'
              ? 'bg-slate-800 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          ทุกรายการ ({expenses.length})
        </button>
      </div>

      {/* Expenses Table / Cards */}
      <div className="space-y-3">
        {filteredExpenses.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs">
            ไม่พบรายการค่าใช้จ่ายในหมวดหมู่นี้
          </div>
        ) : (
          filteredExpenses.map((exp) => (
            <div
              key={exp.id}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3"
            >
              <div className="flex items-start justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm">
                    🧾
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
                      {exp.driverName}
                    </h3>
                    <div className="text-xs text-blue-600 font-mono font-semibold">
                      ทะเบียน: {exp.truckPlate}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-slate-900 font-mono">
                    ฿{exp.amount.toLocaleString()}
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 font-semibold text-[10px]">
                    {categoryLabels[exp.category] || exp.category}
                  </span>
                </div>
              </div>

              {/* Details & Receipt Image Preview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600">
                <div className="md:col-span-2 space-y-2">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="font-bold text-slate-700 block mb-0.5">ประเภทการจ่าย:</span>
                    <span className="font-semibold text-slate-800">
                      {exp.paymentType === 'company_reserve' ? '💳 เงินสำรองบริษัท' : '💵 สำรองจ่ายเอง (ขอเบิกคืน)'}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="font-bold text-slate-700 block mb-0.5">หมายเหตุ:</span>
                    <span>{exp.note || 'ไม่มีหมายเหตุเพิ่มเติม'}</span>
                  </div>
                </div>

                {/* Receipt Image Thumbnail */}
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
                  {exp.receiptImageUrl ? (
                    <div className="space-y-1.5 w-full">
                      <div className="relative group overflow-hidden rounded-lg border border-slate-200 max-h-28 bg-white cursor-pointer">
                        <img
                          src={exp.receiptImageUrl}
                          alt="Receipt thumbnail"
                          className="w-full h-24 object-cover group-hover:scale-105 transition-transform"
                        />
                        <button
                          onClick={() => setActiveImageZoom(exp.receiptImageUrl!)}
                          className="absolute inset-0 bg-slate-900/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity font-bold text-xs gap-1"
                        >
                          <Eye className="w-4 h-4" />
                          <span>ดูรูปขนาดใหญ่</span>
                        </button>
                      </div>
                      <span className="text-[10px] text-blue-600 font-medium">คลิกดูใบเสร็จ</span>
                    </div>
                  ) : (
                    <div className="text-slate-400 text-[11px] py-4">
                      ไม่มีแนบรูปใบเสร็จ
                    </div>
                  )}
                </div>
              </div>

              {/* Review Actions */}
              <div className="pt-2 flex items-center justify-between flex-wrap gap-2 text-xs">
                <div className="text-slate-400 text-[11px]">
                  เวลาที่แจ้ง: {new Date(exp.timestamp).toLocaleString('th-TH')}
                </div>

                {exp.status === 'pending' ? (
                  selectedExpId === exp.id ? (
                    <div className="w-full mt-2 p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
                      <input
                        type="text"
                        placeholder="ระบุหมายเหตุแอดมิน เช่น ใบเสร็จถูกต้อง"
                        value={adminNoteInput}
                        onChange={(e) => setAdminNoteInput(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedExpId(null)}
                          className="px-3 py-1 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium"
                        >
                          ยกเลิก
                        </button>
                        <button
                          onClick={() => handleReview(exp.id, 'rejected')}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          ปฏิเสธ
                        </button>
                        <button
                          onClick={() => handleReview(exp.id, 'approved')}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          อนุมัติเอกสาร
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setSelectedExpId(exp.id)}
                      className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5 font-['Kanit']"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>ตรวจสอบ & อนุมัติ</span>
                    </button>
                  )
                ) : (
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1 ${
                        exp.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {exp.status === 'approved' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {exp.status === 'approved' ? 'อนุมัติเรียบร้อย' : 'ปฏิเสธแล้ว'}
                    </span>
                    {exp.adminNote && (
                      <span className="text-slate-500 text-[11px] italic">
                        ({exp.adminNote})
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Lightbox Receipt Image Modal */}
      {activeImageZoom && (
        <div
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setActiveImageZoom(null)}
        >
          <div className="max-w-xl w-full bg-white rounded-2xl p-4 shadow-2xl space-y-3 relative overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b pb-2">
              <h4 className="font-bold text-slate-900 text-sm font-['Kanit'] flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-blue-600" />
                <span>รูปภาพใบเสร็จรับเงิน</span>
              </h4>
              <button
                onClick={() => setActiveImageZoom(null)}
                className="p-1 text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕ ปิด
              </button>
            </div>
            <div className="max-h-[75vh] overflow-y-auto rounded-xl bg-slate-100 p-2 flex items-center justify-center">
              <img src={activeImageZoom} alt="Receipt full zoom" className="max-w-full h-auto rounded-lg shadow" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
