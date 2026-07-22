import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ApprovalStatus, AdvanceRequest } from '../../types';
import { Wallet, CheckCircle, XCircle, Clock, Check, X, FileImage, Upload, Eye } from 'lucide-react';
import { PaymentSlipModal } from '../PaymentSlipModal';
import { AttachSlipModal } from '../AttachSlipModal';

export const ApproveAdvances: React.FC = () => {
  const { advances, reviewAdvance, attachAdvanceSlip, selectedMonth } = useApp();
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);
  const [adminNoteInput, setAdminNoteInput] = useState<string>('');

  // Modals
  const [viewingSlipReq, setViewingSlipReq] = useState<AdvanceRequest | null>(null);
  const [attachingSlipReq, setAttachingSlipReq] = useState<AdvanceRequest | null>(null);

  // Month filter + Status filter
  const filteredAdvances = advances.filter(a => {
    // Month filter
    if (selectedMonth !== 'all' && !a.timestamp.startsWith(selectedMonth)) {
      return false;
    }
    // Status filter
    if (statusFilter === 'all') return true;
    return a.status === statusFilter;
  });

  const handleReview = (id: string, status: ApprovalStatus) => {
    reviewAdvance(id, status, adminNoteInput);
    setSelectedReqId(null);
    setAdminNoteInput('');
  };

  const handleAttachSlipConfirm = (slipUrl: string, note?: string) => {
    if (attachingSlipReq) {
      if (attachingSlipReq.status === 'pending') {
        reviewAdvance(attachingSlipReq.id, 'approved', note || 'อนุมัติเรียบร้อยและแนบสลิปโอนเงินแล้ว', slipUrl);
      } else {
        attachAdvanceSlip(attachingSlipReq.id, slipUrl);
      }
      setAttachingSlipReq(null);
    }
  };

  const totalPendingAmount = filteredAdvances
    .filter(a => a.status === 'pending')
    .reduce((sum, a) => sum + a.amount, 0);

  return (
    <div className="space-y-5 font-['Prompt']">
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <Wallet className="w-5 h-5 text-emerald-600" />
            <span>อนุมัติการขอเบิกเงินล่วงหน้า & แนบสลิปโอนเงิน</span>
          </h2>
          <p className="text-xs text-slate-500">
            ตรวจสอบรายการขอเบิกเงินล่วงหน้า อนุมัติ และแนบสลิปการโอนเงินส่งให้คนขับ
          </p>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl text-right">
          <div className="text-[10px] text-emerald-800 font-medium font-['Kanit']">ยอดรออนุมัติรวม ({selectedMonth === 'all' ? 'รวมทุกเดือน' : selectedMonth})</div>
          <div className="text-lg font-bold text-emerald-700 font-mono">
            ฿{totalPendingAmount.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-medium flex-wrap">
        <button
          onClick={() => setStatusFilter('pending')}
          className={`px-3.5 py-1.5 rounded-xl transition-all font-['Kanit'] ${
            statusFilter === 'pending'
              ? 'bg-amber-500 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          รออนุมัติ ({advances.filter(a => (selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth)) && a.status === 'pending').length})
        </button>

        <button
          onClick={() => setStatusFilter('approved')}
          className={`px-3.5 py-1.5 rounded-xl transition-all font-['Kanit'] ${
            statusFilter === 'approved'
              ? 'bg-emerald-600 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          อนุมัติแล้ว ({advances.filter(a => (selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth)) && a.status === 'approved').length})
        </button>

        <button
          onClick={() => setStatusFilter('rejected')}
          className={`px-3.5 py-1.5 rounded-xl transition-all font-['Kanit'] ${
            statusFilter === 'rejected'
              ? 'bg-red-600 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          ปฏิเสธ ({advances.filter(a => (selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth)) && a.status === 'rejected').length})
        </button>

        <button
          onClick={() => setStatusFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl transition-all font-['Kanit'] ${
            statusFilter === 'all'
              ? 'bg-slate-800 text-white font-bold shadow-sm'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          ทุกลูกค้า ({advances.filter(a => selectedMonth === 'all' || a.timestamp.startsWith(selectedMonth)).length})
        </button>
      </div>

      {/* List / Table */}
      <div className="space-y-3">
        {filteredAdvances.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-400 text-xs font-['Prompt']">
            ไม่พบรายการเบิกเงินในหมวดหมู่นี้ {selectedMonth !== 'all' && `(ประจำเดือน ${selectedMonth})`}
          </div>
        ) : (
          filteredAdvances.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3"
            >
              <div className="flex items-start justify-between flex-wrap gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-sm">
                    🚚
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
                      {item.driverName}
                    </h3>
                    <div className="text-xs text-blue-600 font-mono font-semibold">
                      ทะเบียน: {item.truckPlate}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-slate-900 font-mono">
                    ฿{item.amount.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    วิธีรับเงิน: {item.paymentMethod === 'transfer' ? `โอนเงิน (${item.bankName})` : 'เงินสด'}
                  </div>
                </div>
              </div>

              {/* Bank and Reason */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-700 block mb-0.5">เหตุผลขอเบิก:</span>
                  <span>{item.reason}</span>
                </div>

                {item.paymentMethod === 'transfer' && (
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-mono">
                    <span className="font-bold text-slate-700 block mb-0.5 font-['Prompt']">ข้อมูลธนาคาร:</span>
                    <span>{item.bankName} - {item.bankAccount}</span>
                  </div>
                )}
              </div>

              {/* Payment Slip Status Section */}
              {item.paymentSlipUrl ? (
                <div className="p-2.5 bg-emerald-50/70 border border-emerald-200/80 rounded-xl flex items-center justify-between flex-wrap gap-2 text-xs text-emerald-900">
                  <div className="flex items-center gap-2">
                    <FileImage className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <span className="font-bold">แนบสลิปโอนเงินแล้ว</span>
                      {item.paymentSlipUploadedAt && (
                        <span className="text-[10px] text-emerald-700 block font-mono">
                          อัปโหลดเมื่อ: {new Date(item.paymentSlipUploadedAt).toLocaleString('th-TH')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewingSlipReq(item)}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-1 font-['Kanit'] shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>ดูสลิปโอนเงิน</span>
                    </button>
                    <button
                      onClick={() => setAttachingSlipReq(item)}
                      className="px-2.5 py-1 bg-white border border-emerald-300 hover:bg-emerald-100 text-emerald-800 font-bold rounded-lg text-xs transition-all flex items-center gap-1 font-['Kanit']"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>เปลี่ยนสลิป</span>
                    </button>
                  </div>
                </div>
              ) : item.status === 'approved' && item.paymentMethod === 'transfer' ? (
                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between flex-wrap gap-2 text-xs text-amber-900 font-['Prompt']">
                  <span className="text-amber-800 text-xs">
                    ⚠️ รายการนี้อนุมัติแล้วแต่ยังไม่ได้แนบสลิปโอนเงิน
                  </span>
                  <button
                    onClick={() => setAttachingSlipReq(item)}
                    className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-1 font-['Kanit'] shadow-sm"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>แนบสลิปโอนเงินตอนนี้</span>
                  </button>
                </div>
              ) : null}

              {/* Status or Review Form */}
              <div className="pt-2 flex items-center justify-between flex-wrap gap-2 text-xs">
                <div className="text-slate-400 text-[11px]">
                  เวลาที่ขอเบิก: {new Date(item.timestamp).toLocaleString('th-TH')}
                </div>

                {item.status === 'pending' ? (
                  selectedReqId === item.id ? (
                    <div className="w-full mt-2 p-3 bg-amber-50 rounded-xl border border-amber-200 space-y-2">
                      <input
                        type="text"
                        placeholder="ระบุหมายเหตุแอดมิน (ถ้ามี) เช่น โอนเงินเรียบร้อยแล้ว"
                        value={adminNoteInput}
                        onChange={(e) => setAdminNoteInput(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                      <div className="flex items-center justify-end gap-2 flex-wrap">
                        <button
                          onClick={() => setSelectedReqId(null)}
                          className="px-3 py-1 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium"
                        >
                          ยกเลิก
                        </button>
                        <button
                          onClick={() => handleReview(item.id, 'rejected')}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          ปฏิเสธ
                        </button>
                        <button
                          onClick={() => handleReview(item.id, 'approved')}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          อนุมัติ (แบบธรรมดา)
                        </button>
                        <button
                          onClick={() => {
                            setSelectedReqId(null);
                            setAttachingSlipReq(item);
                          }}
                          className="px-3.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg flex items-center gap-1 shadow-sm font-['Kanit']"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          อนุมัติพร้อมแนบสลิปโอน
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedReqId(item.id)}
                        className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5 font-['Kanit']"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>พิจารณาอนุมัติ</span>
                      </button>
                      <button
                        onClick={() => setAttachingSlipReq(item)}
                        className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm transition-all flex items-center gap-1.5 font-['Kanit']"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>อนุมัติ & แนบสลิปทันที</span>
                      </button>
                    </div>
                  )
                ) : (
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1 ${
                        item.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {item.status === 'approved' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                      {item.status === 'approved' ? 'อนุมัติเรียบร้อย' : 'ปฏิเสธแล้ว'}
                    </span>
                    {item.adminNote && (
                      <span className="text-slate-500 text-[11px] italic">
                        ({item.adminNote})
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Viewing Slip Modal */}
      {viewingSlipReq && (
        <PaymentSlipModal
          isOpen={!!viewingSlipReq}
          onClose={() => setViewingSlipReq(null)}
          slipUrl={viewingSlipReq.paymentSlipUrl}
          driverName={viewingSlipReq.driverName}
          amount={viewingSlipReq.amount}
          bankName={viewingSlipReq.bankName}
          bankAccount={viewingSlipReq.bankAccount}
          note={viewingSlipReq.adminNote}
        />
      )}

      {/* Attaching Slip Modal */}
      {attachingSlipReq && (
        <AttachSlipModal
          isOpen={!!attachingSlipReq}
          onClose={() => setAttachingSlipReq(null)}
          onConfirm={handleAttachSlipConfirm}
          driverName={attachingSlipReq.driverName}
          amount={attachingSlipReq.amount}
          bankName={attachingSlipReq.bankName}
          bankAccount={attachingSlipReq.bankAccount}
          initialNote={attachingSlipReq.adminNote}
        />
      )}
    </div>
  );
};

