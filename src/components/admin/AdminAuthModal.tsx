import React, { useState } from 'react';
import { Lock, ShieldCheck, KeyRound, ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { loginAdmin } = useApp();
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput.trim()) {
      setErrorMsg('กรุณากรอกรหัสผ่านแอดมิน');
      return;
    }

    const success = loginAdmin(passwordInput.trim());
    if (success) {
      setErrorMsg('');
      setPasswordInput('');
      onSuccess();
    } else {
      setErrorMsg('รหัสผ่านไม่ถูกต้อง! (รหัสผ่านเริ่มต้นคือ admin1234)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn font-['Prompt']">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden">
        {/* Background Decorative Accent */}
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header */}
        <div className="text-center space-y-3 mb-6">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm border border-indigo-100">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 font-['Kanit'] flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <span>เข้าสู่ระบบผู้ดูแลระบบ (Admin)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              ส่วนนี้สำหรับเจ้าหน้าที่แอดมินและฝ่ายบัญชีเพื่อตรวจสอบข้อมูล GPS และคำนวณเงินเดือน
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block font-['Kanit']">
              กรอกรหัสผ่านแอดมิน (Admin Passcode)
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                value={passwordInput}
                onChange={e => {
                  setPasswordInput(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="ระบุรหัสผ่าน..."
                className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-mono"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            
            {/* Password Hint Card */}
            <div className="p-2.5 rounded-xl bg-slate-100 text-[11px] text-slate-600 border border-slate-200/80 flex items-center justify-between">
              <span>🔑 รหัสผ่านเริ่มต้น:</span>
              <button
                type="button"
                onClick={() => setPasswordInput('admin1234')}
                className="font-mono font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded border border-indigo-200 transition-colors"
              >
                admin1234 (คลิกใส่รหัส)
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="pt-2 space-y-2">
            <button
              type="submit"
              id="admin-login-submit-btn"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all font-['Kanit'] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>ยืนยันเข้าสู่ระบบแอดมิน</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 font-['Kanit']"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ยกเลิก (กลับสู่หน้าฝั่งคนขับ)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
