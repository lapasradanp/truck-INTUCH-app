import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, Save, CheckCircle, Phone, CreditCard, Truck, Building } from 'lucide-react';

export const DriverProfileTab: React.FC = () => {
  const { currentDriver, updateDriver } = useApp();
  const [name, setName] = useState(currentDriver?.name || '');
  const [phone, setPhone] = useState(currentDriver?.phone || '');
  const [truckPlate, setTruckPlate] = useState(currentDriver?.truckPlate || '');
  const [truckModel, setTruckModel] = useState(currentDriver?.truckModel || '');
  const [bankName, setBankName] = useState(currentDriver?.bankName || '');
  const [bankAccount, setBankAccount] = useState(currentDriver?.bankAccount || '');
  const [plantName, setPlantName] = useState(currentDriver?.plantName || '');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDriver) return;

    const updatedProfile = {
      ...currentDriver,
      name,
      phone,
      truckPlate,
      truckModel,
      bankName,
      bankAccount,
      plantName
    };

    updateDriver(updatedProfile);
    setSuccessMsg('บันทึกปรับปรุงข้อมูลส่วนตัวเรียบร้อยแล้ว');
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-['Kanit']">
              ข้อมูลส่วนตัวคนขับ
            </h3>
            <p className="text-xs text-slate-500">
              ตรวจสอบและแก้ไขเบอร์โทรติดต่อ และเลขที่บัญชีรับเงินโอน
            </p>
          </div>
        </div>

        {successMsg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="font-medium">{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSaveProfile} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">เบอร์โทรศัพท์</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">แพลนท์ประจำ</label>
              <input
                type="text"
                required
                value={plantName}
                onChange={(e) => setPlantName(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">ทะเบียนรถ 10 ล้อ</label>
              <input
                type="text"
                required
                value={truckPlate}
                onChange={(e) => setTruckPlate(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">รุ่น/ยี่ห้อรถ</label>
              <input
                type="text"
                required
                value={truckModel}
                onChange={(e) => setTruckModel(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-800"
              />
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="font-bold text-slate-800 flex items-center gap-1.5 font-['Kanit']">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span>ข้อมูลบัญชีธนาคารสำหรับรับโอนเงิน</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-600 mb-1">ชื่อธนาคาร / พร้อมเพย์</label>
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-600 mb-1">เลขที่บัญชี</label>
                <input
                  type="text"
                  required
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-slate-800 font-mono"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 font-['Kanit']"
          >
            <Save className="w-4 h-4" />
            <span>บันทึกการเปลี่ยนแปลง</span>
          </button>
        </form>
      </div>
    </div>
  );
};
