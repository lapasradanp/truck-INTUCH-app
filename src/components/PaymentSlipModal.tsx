import React from 'react';
import { X, Download, ShieldCheck, CheckCircle2, FileText, ArrowDownRight } from 'lucide-react';

interface PaymentSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  slipUrl?: string;
  driverName?: string;
  amount?: number;
  bankName?: string;
  bankAccount?: string;
  title?: string;
  note?: string;
}

export const PaymentSlipModal: React.FC<PaymentSlipModalProps> = ({
  isOpen,
  onClose,
  slipUrl,
  driverName,
  amount,
  bankName,
  bankAccount,
  title = 'สลิปการโอนเงิน (Transfer Receipt)',
  note
}) => {
  if (!isOpen || !slipUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fadeIn font-['Prompt']">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 relative overflow-hidden space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base font-['Kanit'] flex items-center gap-1.5">
                <span>{title}</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                  ตรวจสอบแล้ว
                </span>
              </h3>
              <p className="text-xs text-slate-500">
                หลักฐานการโอนเงินแนบโดยแอดมินระบบ
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Info pill if provided */}
        {(driverName || amount) && (
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between text-xs font-['Prompt']">
            <div>
              <span className="text-slate-500 block">ผู้รับโอน (คนขับ):</span>
              <strong className="text-slate-900 text-sm font-['Kanit']">{driverName}</strong>
              {bankName && bankAccount && (
                <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                  {bankName} ({bankAccount})
                </div>
              )}
            </div>
            {amount !== undefined && (
              <div className="text-right">
                <span className="text-slate-500 block">ยอดโอนเงิน:</span>
                <strong className="text-emerald-600 text-lg font-mono font-bold">
                  ฿{amount.toLocaleString()}
                </strong>
              </div>
            )}
          </div>
        )}

        {/* Image Container */}
        <div className="bg-slate-900 rounded-2xl p-2 flex items-center justify-center max-h-[420px] overflow-auto border border-slate-800">
          <img
            src={slipUrl}
            alt="สลิปการโอนเงิน"
            className="max-h-[380px] w-auto object-contain rounded-xl shadow-lg"
          />
        </div>

        {note && (
          <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <FileText className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>หมายเหตุจากแอดมิน:</strong> {note}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <a
            href={slipUrl}
            download="payment-slip.svg"
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 font-['Kanit']"
          >
            <Download className="w-4 h-4" />
            <span>ดาวน์โหลดสลิป</span>
          </a>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md transition-all font-['Kanit']"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
