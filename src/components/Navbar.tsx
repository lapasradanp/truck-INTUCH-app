import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Truck, ShieldCheck, UserCheck, RefreshCw, Share2, Lock, Unlock, KeyRound } from 'lucide-react';
import { AdminAuthModal } from './admin/AdminAuthModal';
import { ShareLinksModal } from './ShareLinksModal';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    setCurrentUser,
    currentDriver,
    drivers,
    resetAllData,
    isAdminAuthenticated,
    logoutAdmin,
    isShareModalOpen,
    setShareModalOpen
  } = useApp();

  const [isAdminAuthModalOpen, setAdminAuthModalOpen] = useState(false);

  const handleSwitchRole = (role: 'driver' | 'admin', driverId?: string) => {
    if (role === 'admin') {
      if (!isAdminAuthenticated) {
        setAdminAuthModalOpen(true);
        return;
      }
      setCurrentUser({
        id: 'usr-admin-1',
        email: 'admin@truck.co.th',
        name: 'ผู้ดูแลระบบ (Admin)',
        role: 'admin'
      });
      window.location.hash = '#admin';
    } else {
      const targetDriver = drivers.find(d => d.id === driverId) || drivers[0];
      setCurrentUser({
        id: `usr-driver-${targetDriver.id}`,
        email: targetDriver.email,
        name: targetDriver.name,
        role: 'driver',
        driverProfileId: targetDriver.id
      });
      window.location.hash = '#driver';
    }
  };

  const handleAdminAuthSuccess = () => {
    setAdminAuthModalOpen(false);
    setCurrentUser({
      id: 'usr-admin-1',
      email: 'admin@truck.co.th',
      name: 'ผู้ดูแลระบบ (Admin)',
      role: 'admin'
    });
    window.location.hash = '#admin';
  };

  return (
    <>
      <header className="bg-slate-900 text-white shadow-md border-b border-slate-800 sticky top-0 z-40 font-['Prompt']">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between flex-wrap gap-3">
          {/* Logo & App Title */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-blue-600 to-cyan-500 p-2.5 rounded-xl shadow-lg shadow-blue-500/20 text-white">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white font-['Kanit']">
                  ระบบติดตามรถ 10 ล้อ & ค่าใช้จ่าย
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  PRO
                </span>
              </div>
              <p className="text-xs text-slate-400">
                ระบบเช็คอินพิกัด GPS, ขอเบิกเงินล่วงหน้า และจัดการเอกสาร
              </p>
            </div>
          </div>

          {/* Role Switcher & Share & Admin Locks */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto flex-wrap">
            {/* Share Links Button */}
            <button
              id="share-links-btn"
              onClick={() => setShareModalOpen(true)}
              className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all font-['Kanit']"
              title="แชร์ลิงก์ให้คนขับและแอดมิน"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>แชร์ลิงก์ใช้งาน</span>
            </button>

            {/* Quick Switch Role Pills */}
            <div className="bg-slate-800 p-1 rounded-xl flex items-center border border-slate-700/60 text-xs">
              <button
                id="switch-to-driver-btn"
                onClick={() => handleSwitchRole('driver')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                  currentUser.role === 'driver'
                    ? 'bg-blue-600 text-white shadow-sm font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>ฝั่งคนขับ (ไม่ต้องใส่รหัส)</span>
              </button>

              <button
                id="switch-to-admin-btn"
                onClick={() => handleSwitchRole('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                  currentUser.role === 'admin'
                    ? 'bg-indigo-600 text-white shadow-sm font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                {isAdminAuthenticated ? (
                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                )}
                <span>แอดมิน {isAdminAuthenticated ? '(ปลดล็อคแล้ว)' : '(ใส่รหัส)'}</span>
              </button>
            </div>

            {/* Lock Admin / Logout Button if logged as Admin */}
            {currentUser.role === 'admin' && isAdminAuthenticated && (
              <button
                id="admin-logout-btn"
                onClick={logoutAdmin}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-rose-950/60 text-rose-300 border border-rose-800/50 rounded-lg text-xs font-medium flex items-center gap-1 transition-all"
                title="ออกจากระบบแอดมิน / ล็อคหน้าจอ"
              >
                <Lock className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden sm:inline">ล็อกแอดมิน</span>
              </button>
            )}

            {/* Current Driver Select Dropdown (If driver view) */}
            {currentUser.role === 'driver' && (
              <select
                id="driver-select-dropdown"
                value={currentDriver?.id}
                onChange={(e) => handleSwitchRole('driver', e.target.value)}
                className="bg-slate-800 text-xs text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 font-['Prompt']"
                title="สลับผู้ใช้คนขับทดสอบ"
              >
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.truckPlate})
                  </option>
                ))}
              </select>
            )}

            {/* Reset Demo Data Button */}
            <button
              id="reset-data-btn"
              onClick={() => {
                if (confirm('คุณต้องการรีเซ็ตข้อมูลทดสอบกลับเป็นค่าเริ่มต้นหรือไม่?')) {
                  resetAllData();
                }
              }}
              title="รีเซ็ตข้อมูลตัวอย่าง"
              className="p-1.5 text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Admin Auth Modal */}
      <AdminAuthModal
        isOpen={isAdminAuthModalOpen}
        onClose={() => setAdminAuthModalOpen(false)}
        onSuccess={handleAdminAuthSuccess}
      />

      {/* Share Links Modal */}
      <ShareLinksModal
        isOpen={isShareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </>
  );
};
