import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DriverProfile } from '../../types';
import { UserPlus, Search, Edit3, Trash2, Phone, CreditCard, Truck, CheckCircle2, XCircle, X, Save } from 'lucide-react';

export const DriverManagement: React.FC = () => {
  const { drivers, addDriver, updateDriver, deleteDriver } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingDriver, setEditingDriver] = useState<DriverProfile | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for adding new driver
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newTruckPlate, setNewTruckPlate] = useState('');
  const [newTruckModel, setNewTruckModel] = useState('HINO 500 Victor 10 ล้อ');
  const [newBankName, setNewBankName] = useState('ธนาคารกสิกรไทย');
  const [newBankAccount, setNewBankAccount] = useState('');
  const [newPlantName, setNewPlantName] = useState('แพลนท์บางนา-ตราด');

  const filteredDrivers = drivers.filter((d) => {
    const term = searchTerm.toLowerCase();
    return (
      d.name.toLowerCase().includes(term) ||
      d.truckPlate.toLowerCase().includes(term) ||
      d.phone.toLowerCase().includes(term) ||
      d.plantName.toLowerCase().includes(term)
    );
  });

  const handleCreateDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newTruckPlate.trim()) {
      alert('กรุณากรอกชื่อและทะเบียนรถให้ครบถ้วน');
      return;
    }

    addDriver({
      email: newEmail || `${Date.now()}@truck.co.th`,
      name: newName,
      phone: newPhone || '080-000-0000',
      truckPlate: newTruckPlate,
      truckModel: newTruckModel,
      bankName: newBankName,
      bankAccount: newBankAccount,
      plantName: newPlantName,
      status: 'active',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
    });

    setIsAddModalOpen(false);
    // Reset form
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setNewTruckPlate('');
    setNewBankAccount('');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDriver) {
      updateDriver(editingDriver);
      setEditingDriver(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Actions */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
            <Truck className="w-5 h-5 text-indigo-600" />
            <span>ระบบจัดการข้อมูลคนขับรถ 10 ล้อ (Driver Management)</span>
          </h2>
          <p className="text-xs text-slate-500">
            แอดมินสามารถเพิ่ม แก้ไขทะเบียนรถ เบอร์โทร เลขที่บัญชี หรือลบข้อมูลคนขับได้ที่นี่
          </p>
        </div>

        <button
          id="add-driver-btn"
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-sm hover:shadow flex items-center gap-2 transition-all font-['Kanit']"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ เพิ่มคนขับใหม่</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          id="search-driver-input"
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ค้นหาตามชื่อคนขับ, ทะเบียนรถ, เบอร์โทรศัพท์ หรือชื่อแพลนท์..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-['Prompt']"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
      </div>

      {/* Drivers List Grid / Table */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDrivers.map((driver) => (
          <div
            key={driver.id}
            className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
          >
            <div>
              {/* Driver top row */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0">
                    <img
                      src={driver.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                      alt={driver.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm font-['Kanit']">
                      {driver.name}
                    </h3>
                    <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{driver.phone}</span>
                    </div>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    driver.status === 'active'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {driver.status === 'active' ? 'ปฏิบัติงาน' : 'พักงาน'}
                </span>
              </div>

              {/* Truck and Bank details */}
              <div className="pt-3 space-y-2 text-xs text-slate-600">
                <div className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <span className="text-slate-500 font-medium">ทะเบียนรถ 10 ล้อ:</span>
                  <span className="font-mono font-bold text-blue-700">{driver.truckPlate}</span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">รุ่นรถ:</span>
                  <span className="text-slate-700 font-medium">{driver.truckModel}</span>
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">แพลนท์ประจำ:</span>
                  <span className="text-slate-700 font-medium">{driver.plantName}</span>
                </div>

                <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 text-[11px] space-y-0.5">
                  <div className="text-slate-400 font-medium flex items-center gap-1">
                    <CreditCard className="w-3 h-3 text-slate-400" />
                    <span>บัญชีรับเงิน:</span>
                  </div>
                  <div className="font-mono text-slate-800 font-semibold pl-4">
                    {driver.bankName} - {driver.bankAccount}
                  </div>
                </div>
              </div>
            </div>

            {/* Actions button */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                id={`edit-driver-btn-${driver.id}`}
                onClick={() => setEditingDriver(driver)}
                className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium rounded-lg text-xs flex items-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>แก้ไขข้อมูล</span>
              </button>

              <button
                id={`delete-driver-btn-${driver.id}`}
                onClick={() => {
                  if (confirm(`คุณต้องการลบข้อมูลคนขับ "${driver.name}" หรือไม่?`)) {
                    deleteDriver(driver.id);
                  }
                }}
                className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs transition-colors"
                title="ลบข้อมูล"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Driver Modal */}
      {editingDriver && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 font-['Prompt']">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-blue-600" />
                <span>แก้ไขข้อมูลคนขับ: {editingDriver.name}</span>
              </h3>
              <button
                onClick={() => setEditingDriver(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  required
                  value={editingDriver.name}
                  onChange={(e) => setEditingDriver({ ...editingDriver, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">เบอร์โทรศัพท์</label>
                  <input
                    type="text"
                    required
                    value={editingDriver.phone}
                    onChange={(e) => setEditingDriver({ ...editingDriver, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">สถานะ</label>
                  <select
                    value={editingDriver.status}
                    onChange={(e) => setEditingDriver({ ...editingDriver, status: e.target.value as 'active' | 'inactive' })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    <option value="active">ปฏิบัติงาน (Active)</option>
                    <option value="inactive">พักงาน (Inactive)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ทะเบียนรถ 10 ล้อ</label>
                  <input
                    type="text"
                    required
                    value={editingDriver.truckPlate}
                    onChange={(e) => setEditingDriver({ ...editingDriver, truckPlate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold text-blue-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">รุ่น/ยี่ห้อรถ</label>
                  <input
                    type="text"
                    required
                    value={editingDriver.truckModel}
                    onChange={(e) => setEditingDriver({ ...editingDriver, truckModel: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">แพลนท์ประจำ</label>
                <input
                  type="text"
                  required
                  value={editingDriver.plantName}
                  onChange={(e) => setEditingDriver({ ...editingDriver, plantName: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <label className="block font-semibold text-slate-700">ข้อมูลการโอนเงิน</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="ธนาคาร"
                      value={editingDriver.bankName}
                      onChange={(e) => setEditingDriver({ ...editingDriver, bankName: e.target.value })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="เลขบัญชี"
                      value={editingDriver.bankAccount}
                      onChange={(e) => setEditingDriver({ ...editingDriver, bankAccount: e.target.value })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingDriver(null)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-1.5 font-['Kanit']"
                >
                  <Save className="w-4 h-4" />
                  <span>บันทึกการแก้ไข</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Driver Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 font-['Prompt']">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-indigo-600" />
                <span>เพิ่มคนขับรถ 10 ล้อ คนใหม่</span>
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDriver} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">ชื่อ-นามสกุล คนขับ <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="เช่น นายอนันต์ ขยันยิ่ง"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">เบอร์โทรศัพท์</label>
                  <input
                    type="text"
                    placeholder="081-000-0000"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">อีเมลคนขับ</label>
                  <input
                    type="email"
                    placeholder="driver@truck.co.th"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">ทะเบียนรถ 10 ล้อ <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น 84-5511 กรุงเทพฯ"
                    value={newTruckPlate}
                    onChange={(e) => setNewTruckPlate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">รุ่น/ยี่ห้อรถ</label>
                  <input
                    type="text"
                    value={newTruckModel}
                    onChange={(e) => setNewTruckModel(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">แพลนท์ประจำ</label>
                <input
                  type="text"
                  value={newPlantName}
                  onChange={(e) => setNewPlantName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <label className="block font-semibold text-slate-700">ข้อมูลบัญชีธนาคาร</label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      placeholder="ชื่อธนาคาร"
                      value={newBankName}
                      onChange={(e) => setNewBankName(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="เลขที่บัญชี"
                      value={newBankAccount}
                      onChange={(e) => setNewBankAccount(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 font-medium hover:bg-slate-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl flex items-center gap-1.5 font-['Kanit']"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>บันทึกเพิ่มคนขับใหม่</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
