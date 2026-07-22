import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, UserCheck, ShieldCheck, Share2, Sparkles } from 'lucide-react';

interface ShareLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareLinksModal: React.FC<ShareLinksModalProps> = ({ isOpen, onClose }) => {
  const [copiedType, setCopiedType] = useState<'driver' | 'admin' | null>(null);

  if (!isOpen) return null;

  const baseUrl = window.location.origin;
  const driverLink = `${baseUrl}/?role=driver`;
  const adminLink = `${baseUrl}/?role=admin`;

  const copyToClipboard = (text: string, type: 'driver' | 'admin') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedType(null);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn font-['Prompt']">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg font-['Kanit'] flex items-center gap-2">
                <span>แชร์ลิงก์แยกการใช้งาน</span>
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              </h3>
              <p className="text-xs text-slate-500">
                ส่งลิงก์แยกให้คนขับเปิดใช้งานง่าย และลิงก์สำหรับแอดมินที่มีระบบล็อครหัสผ่าน
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Link Cards */}
        <div className="space-y-4">
          {/* Driver Link Card */}
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-blue-200 bg-blue-50/40 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                  <UserCheck className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm font-['Kanit'] flex items-center gap-2">
                    <span>1. ลิงก์สำหรับคนขับ (Driver URL)</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      ไม่ต้องใช้รหัสผ่าน (ใช้ง่ายที่สุด)
                    </span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    ส่งให้คนขับผ่าน LINE/SMS เปิดขึ้นมาเช็คอิน GPS และขอเบิกเงินได้ทันที
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <input
                type="text"
                readOnly
                value={driverLink}
                className="w-full text-xs text-slate-700 bg-transparent font-mono outline-none"
              />
              <button
                id="copy-driver-link-btn"
                onClick={() => copyToClipboard(driverLink, 'driver')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all font-['Kanit'] ${
                  copiedType === 'driver'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {copiedType === 'driver' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>คัดลอกแล้ว!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>คัดลอกลิงก์คนขับ</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Admin Link Card */}
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm font-['Kanit'] flex items-center gap-2">
                    <span>2. ลิงก์สำหรับแอดมิน (Admin URL)</span>
                    <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded-full">
                      มีระบบใส่รหัสผ่านล็อค
                    </span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    สำหรับผู้จัดการและบัญชี (รหัสผ่านเริ่มต้น: <strong className="font-mono text-indigo-700">admin1234</strong>)
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
              <input
                type="text"
                readOnly
                value={adminLink}
                className="w-full text-xs text-slate-700 bg-transparent font-mono outline-none"
              />
              <button
                id="copy-admin-link-btn"
                onClick={() => copyToClipboard(adminLink, 'admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 transition-all font-['Kanit'] ${
                  copiedType === 'admin'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {copiedType === 'admin' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>คัดลอกแล้ว!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>คัดลอกลิงก์แอดมิน</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="pt-2 text-center">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all font-['Kanit']"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
};
