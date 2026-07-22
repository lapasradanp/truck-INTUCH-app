import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentMethod, AdvanceRequest } from '../../types';
import { DollarSign, Wallet, CreditCard, Send, Clock, CheckCircle, XCircle, FileImage, Eye } from 'lucide-react';
import { PaymentSlipModal } from '../PaymentSlipModal';

export const AdvanceRequestTab: React.FC = () => {
  const { currentDriver, addAdvance, advances, selectedMonth } = useApp();
  const [amount, setAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('transfer');
  const [bankAccount, setBankAccount] = useState<string>(currentDriver?.bankAccount || '');
  const [bankName, setBankName] = useState<string>(currentDriver?.bankName || 'ธนาคารกสิกรไทย');
  const [reason, setReason] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Modal for driver viewing payment slip
  const [viewSlipReq, setViewSlipReq] = useState<AdvanceRequest | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert('กรุณาระบุจำนวนเงินที่ถูกต้อง');
      return;
    }
    if (!reason.trim()) {
      alert('กรุณาระบุเหตุผลการเบิกเงิน');
      return;
    }

    setIsSubmitting(true);
    try {
      await addAdvance(numAmount, paymentMethod, bankAccount, bankName, reason);
      setSuccessMsg(`ส่งคำขอเบิกเงินล่วงหน้าจำนวน ${numAmount.toLocaleString()} บาท เรียบร้อยแล้ว`);
      setAmount('');
      setReason('');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err) {
      alert('เกิดข้อผิดพลาดในการบันทึกคำขอ');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter advances for current driver + selected month
  const myAdvances = advances.filter(a => {
    const isMine = a.driverId === currentDriver?.id;
    if (!isMine) return false;
    if (selectedMonth !== 'all') {
      return a.timestamp.startsWith(selectedMonth);
    }
    return true;
  });

  return (
    <div className="space-y-5 font-['Prompt']">
      {/* Form Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
          <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-['Kanit']">
              ฟอร์มขอเบิกเงินล่วงหน้า
            </h3>
            <p className="text-xs text-slate-500">
              ระบุจำนวนเงิน วิธีการรับเงิน และเหตุผลที่ต้องการเบิก
            </p>
          </div>
        </div>

        {successMsg && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-sm flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span className="font-medium">{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Amount input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              จำนวนเงินที่ต้องการเบิก (บาท) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="advance-amount-input"
                type="number"
                min="50"
                step="50"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="เช่น 1500"
                className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono"
              />
              <div className="absolute left-3 top-3.5 text-slate-400 font-bold">฿</div>
              <div className="absolute right-3 top-3.5 text-xs text-slate-400 font-medium">บาท</div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              วิธีการรับเงิน <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                id="method-transfer-btn"
                onClick={() => setPaymentMethod('transfer')}
                className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                  paymentMethod === 'transfer'
                    ? 'border-blue-500 bg-blue-50/60 text-blue-900 font-semibold shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CreditCard className={`w-5 h-5 ${paymentMethod === 'transfer' ? 'text-blue-600' : 'text-slate-400'}`} />
                <div>
                  <div className="text-xs font-bold font-['Kanit']">โอนเข้าบัญชี</div>
                  <div className="text-[10px] text-slate-500">ผ่าน PromptPay / บัญชีธนาคาร</div>
                </div>
              </button>

              <button
                type="button"
                id="method-cash-btn"
                onClick={() => setPaymentMethod('cash')}
                className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                  paymentMethod === 'cash'
                    ? 'border-emerald-500 bg-emerald-50/60 text-emerald-900 font-semibold shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <DollarSign className={`w-5 h-5 ${paymentMethod === 'cash' ? 'text-emerald-600' : 'text-slate-400'}`} />
                <div>
                  <div className="text-xs font-bold font-['Kanit']">รับเงินสด</div>
                  <div className="text-[10px] text-slate-500">รับหน้าเคาน์เตอร์การเงิน</div>
                </div>
              </button>
            </div>
          </div>

          {/* Bank Account Info (If transfer) */}
          {paymentMethod === 'transfer' && (
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    ธนาคาร
                  </label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-800"
                  >
                    <option value="ธนาคารกสิกรไทย">ธนาคารกสิกรไทย</option>
                    <option value="ธนาคารไทยพาณิชย์">ธนาคารไทยพาณิชย์</option>
                    <option value="ธนาคารกรุงเทพ">ธนาคารกรุงเทพ</option>
                    <option value="ธนาคารกรุงไทย">ธนาคารกรุงไทย</option>
                    <option value="ธนาคารกรุงศรีอยุธยา">ธนาคารกรุงศรีอยุธยา</option>
                    <option value="พร้อมเพย์ PromptPay">พร้อมเพย์ PromptPay</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 mb-1">
                    เลขที่บัญชี / เบอร์พร้อมเพย์
                  </label>
                  <input
                    type="text"
                    required
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value)}
                    placeholder="เช่น 123-4-56789-0"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Reason */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              เหตุผลการเบิกเงิน <span className="text-red-500">*</span>
            </label>
            <textarea
              id="advance-reason-input"
              rows={2}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="เช่น ค่าน้ำมันสำรองเดินทางต่างจังหวัด, ค่าผ่านทางด่วนย่านพระราม 2"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-['Prompt']"
            />
          </div>

          <button
            type="submit"
            id="submit-advance-btn"
            disabled={isSubmitting}
            className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2 font-['Kanit'] disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>ส่งคำขอเบิกเงินล่วงหน้า</span>
          </button>
        </form>
      </div>

      {/* History of advance requests */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h4 className="text-sm font-bold text-slate-900 font-['Kanit'] flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-500" />
            <span>ประวัติการขอเบิกเงินล่วงหน้า ({myAdvances.length} รายการ)</span>
          </span>
          {selectedMonth !== 'all' && (
            <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-mono">
              ประจำเดือน: {selectedMonth}
            </span>
          )}
        </h4>

        {myAdvances.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs font-['Prompt']">
            ยังไม่มีประวัติการเบิกเงินล่วงหน้า {selectedMonth !== 'all' && `ในเดือน ${selectedMonth}`}
          </div>
        ) : (
          <div className="space-y-2.5">
            {myAdvances.map((adv) => (
              <div
                key={adv.id}
                className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm font-mono">
                        ฿{adv.amount.toLocaleString()}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-200/80 text-slate-700 text-[10px]">
                        {adv.paymentMethod === 'transfer' ? 'โอนเงิน' : 'เงินสด'}
                      </span>
                    </div>
                    <div className="text-slate-600">{adv.reason}</div>
                    <div className="text-[10px] text-slate-400">
                      {new Date(adv.timestamp).toLocaleString('th-TH')}
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0 space-y-1">
                    {adv.status === 'approved' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px]">
                        <CheckCircle className="w-3.5 h-3.5" />
                        อนุมัติแล้ว
                      </span>
                    )}
                    {adv.status === 'rejected' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 text-red-800 font-bold text-[11px]">
                        <XCircle className="w-3.5 h-3.5" />
                        ปฏิเสธ
                      </span>
                    )}
                    {adv.status === 'pending' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px]">
                        <Clock className="w-3.5 h-3.5" />
                        รออนุมัติ
                      </span>
                    )}
                  </div>
                </div>

                {/* If payment slip attached */}
                {adv.paymentSlipUrl ? (
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between bg-emerald-50/80 p-2 rounded-xl text-emerald-900">
                    <div className="flex items-center gap-2 text-[11px]">
                      <FileImage className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold">แอดมินแนบสลิปการโอนเงินแล้ว</span>
                    </div>
                    <button
                      onClick={() => setViewSlipReq(adv)}
                      className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-lg transition-all flex items-center gap-1 font-['Kanit'] shadow-sm"
                    >
                      <Eye className="w-3 h-3" />
                      <span>เปิดดูสลิปโอนเงิน</span>
                    </button>
                  </div>
                ) : adv.adminNote ? (
                  <div className="text-[11px] text-slate-500 bg-slate-100 p-2 rounded-lg italic">
                    หมายเหตุแอดมิน: {adv.adminNote}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Slip Modal */}
      {viewSlipReq && (
        <PaymentSlipModal
          isOpen={!!viewSlipReq}
          onClose={() => setViewSlipReq(null)}
          slipUrl={viewSlipReq.paymentSlipUrl}
          driverName={viewSlipReq.driverName}
          amount={viewSlipReq.amount}
          bankName={viewSlipReq.bankName}
          bankAccount={viewSlipReq.bankAccount}
          note={viewSlipReq.adminNote}
        />
      )}
    </div>
  );
};
