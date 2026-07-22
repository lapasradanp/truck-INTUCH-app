import React, { useState } from 'react';
import { X, Upload, Image, CheckCircle, Sparkles, FileCheck, AlertCircle } from 'lucide-react';
import { SAMPLE_PAYMENT_SLIP_IMAGE } from '../data/initialData';

interface AttachSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (slipUrl: string, note?: string) => void;
  driverName: string;
  amount: number;
  bankName?: string;
  bankAccount?: string;
  initialNote?: string;
}

export const AttachSlipModal: React.FC<AttachSlipModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  driverName,
  amount,
  bankName,
  bankAccount,
  initialNote = ''
}) => {
  const [slipImage, setSlipImage] = useState<string>(SAMPLE_PAYMENT_SLIP_IMAGE);
  const [note, setNote] = useState<string>(initialNote || 'โอนเงินเข้าบัญชีเรียบร้อยแล้ว');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('ขนาดไฟล์ใหญ่เกินไป กรุณาใช้รูปไม่เกิน 5MB');
        return;
      }
      setErrorMsg('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setSlipImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slipImage) {
      setErrorMsg('กรุณาแนบรูปสลิปการโอนเงิน');
      return;
    }
    onConfirm(slipImage, note);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn font-['Prompt']">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative overflow-hidden space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base font-['Kanit']">
                แนบสลิปโอนเงิน (Attach Transfer Slip)
              </h3>
              <p className="text-xs text-slate-500">
                แนบหลักฐานการโอนเงินส่งให้คนขับตรวจสอบ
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

        {/* Transfer Target summary */}
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 text-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-slate-500">คนขับผู้รับเงิน:</span>
            <strong className="text-slate-900 font-['Kanit']">{driverName}</strong>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-500">จำนวนเงิน:</span>
            <strong className="text-emerald-600 font-mono font-bold text-sm">
              ฿{amount.toLocaleString()}
            </strong>
          </div>
          {bankName && bankAccount && (
            <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1 border-t border-slate-200/60">
              <span>บัญชีโอน:</span>
              <span>{bankName} - {bankAccount}</span>
            </div>
          )}
        </div>

        {/* Upload form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 block font-['Kanit']">
              เลือกรูปภาพสลิป หรือ ใช้สลิปตัวอย่าง
            </label>

            {/* Quick sample slip button */}
            <div className="flex items-center justify-between gap-2 p-2.5 bg-indigo-50/60 rounded-xl border border-indigo-100 text-xs text-indigo-900">
              <span className="flex items-center gap-1.5 font-medium">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>ใช้สลิปตัวอย่างจำลอง K-Bank</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSlipImage(SAMPLE_PAYMENT_SLIP_IMAGE);
                  setErrorMsg('');
                }}
                className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs font-['Kanit'] transition-all"
              >
                เลือกสลิปตัวอย่าง
              </button>
            </div>

            {/* File Input Box */}
            <div className="relative border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-2xl p-4 text-center transition-all bg-slate-50 hover:bg-slate-100/80 cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Image className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-700 font-['Kanit']">
                คลิกเพื่ออัปโหลดไฟล์สลิปของคุณ
              </div>
              <p className="text-[10px] text-slate-400 mt-0.5">
                รองรับ JPG, PNG, WEBP (ไม่เกิน 5MB)
              </p>
            </div>

            {/* Image Preview */}
            {slipImage && (
              <div className="mt-2 p-2 bg-slate-900 rounded-2xl text-center space-y-1">
                <div className="text-[10px] text-emerald-400 font-bold flex items-center justify-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>ตัวอย่างสลิปที่จะแนบ:</span>
                </div>
                <img
                  src={slipImage}
                  alt="สลิปพรีวิว"
                  className="max-h-40 mx-auto rounded-lg object-contain shadow-md"
                />
              </div>
            )}
          </div>

          {/* Admin Note */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block font-['Kanit']">
              หมายเหตุแอดมิน / บันทึกการโอน
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="ระบุ เช่น โอนผ่าน K-Bank เวลา 15:30 น."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {errorMsg && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Submit */}
          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all font-['Kanit']"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md transition-all font-['Kanit'] flex items-center gap-1.5"
            >
              <FileCheck className="w-4 h-4" />
              <span>บันทึกและส่งสลิป</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
