import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { DriverView } from './components/driver/DriverView';
import { AdminView } from './components/admin/AdminView';
import { AdminAuthModal } from './components/admin/AdminAuthModal';
import { Lock, ShieldAlert, KeyRound, UserCheck } from 'lucide-react';

function MainContent() {
  const { currentUser, setCurrentUser, isAdminAuthenticated } = useApp();
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-['Prompt']">
      <Navbar />

      <main className="flex-1">
        {currentUser.role === 'driver' ? (
          <DriverView />
        ) : isAdminAuthenticated ? (
          <AdminView />
        ) : (
          /* Locked Admin View Screen */
          <div className="max-w-md mx-auto px-4 py-16 text-center space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4 relative overflow-hidden">
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-100 shadow-sm">
                <Lock className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900 font-['Kanit'] flex items-center justify-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-600" />
                  <span>ต้องระบุรหัสผ่านแอดมิน</span>
                </h2>
                <p className="text-xs text-slate-500">
                  หน้านี้สำหรับผู้ดูแลระบบและฝ่ายบัญชีเท่านั้น กรุณากรอกรหัสผ่านเพื่อปลดล็อคเข้าใช้งาน
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 font-mono">
                🔑 รหัสผ่านเริ่มต้นคือ: <strong>admin1234</strong>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  id="unlock-admin-view-btn"
                  onClick={() => setAuthModalOpen(true)}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md shadow-indigo-600/20 transition-all font-['Kanit'] flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>ใส่รหัสผ่านเพื่อปลดล็อคแอดมิน</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentUser({
                      id: 'usr-driver-1',
                      email: 'driver@truck.co.th',
                      name: 'ฝั่งคนขับ',
                      role: 'driver'
                    });
                    window.location.hash = '#driver';
                  }}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-all flex items-center justify-center gap-2 font-['Kanit']"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>สลับไปใช้งานฝั่งคนขับ (ไม่ต้องใส่รหัส)</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Admin Auth Modal */}
      <AdminAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={() => setAuthModalOpen(false)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-4 text-center text-xs border-t border-slate-800 font-['Prompt']">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between flex-wrap gap-2">
          <span>© 2026 ระบบติดตามคนขับรถ 10 ล้อ และจัดการค่าใช้จ่าย (10-Wheeler Fleet Management System)</span>
          <span className="text-slate-500">รองรับ Firebase Firestore & LocalStorage</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
