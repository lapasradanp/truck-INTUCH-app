import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ExpenseCategory, ExpensePaymentType } from '../../types';
import { SAMPLE_RECEIPT_IMAGE } from '../../data/initialData';
import { Receipt, Camera, Upload, CheckCircle, Clock, XCircle, FileText, Image as ImageIcon } from 'lucide-react';

export const ExpenseClaimTab: React.FC = () => {
  const { currentDriver, addExpense, expenses, selectedMonth } = useApp();
  const [category, setCategory] = useState<ExpenseCategory>('fuel');
  const [amount, setAmount] = useState<string>('');
  const [paymentType, setPaymentType] = useState<ExpensePaymentType>('company_reserve');
  const [note, setNote] = useState<string>('');
  const [receiptImage, setReceiptImage] = useState<string | undefined>(SAMPLE_RECEIPT_IMAGE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const categoryLabels: Record<ExpenseCategory, { label: string; icon: string }> = {
    fuel: { label: 'ค่าน้ำมันเชื้อเพลิง', icon: '⛽' },
    repair: { label: 'ค่าซ่อมบำรุงรถ', icon: '🔧' },
    tire: { label: 'ค่าเปลี่ยนยาง / ปะยาง', icon: '🛞' },
    equipment: { label: 'ค่าเบิกอุปกรณ์เครื่องมือ', icon: '🛠️' },
    allowance: { label: 'เบี้ยเลี้ยง / ค่าอาหาร', icon: '🍱' },
    other: { label: 'ค่าใช้จ่ายอื่นๆ', icon: '🧾' }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      alert('กรุณาระบุจำนวนเงินที่ถูกต้อง');
      return;
    }

    setIsSubmitting(true);
    try {
      await addExpense(category, numAmount, paymentType, receiptImage, note);
      setSuccessMsg(`บันทึกแจ้งค่าใช้จ่าย ${categoryLabels[category].label} จำนวน ${numAmount.toLocaleString()} บาท เรียบร้อยแล้ว`);
      setAmount('');
      setNote('');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err) {
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter expenses for current driver + selected month
  const myExpenses = expenses.filter(e => {
    const isMine = e.driverId === currentDriver?.id;
    if (!isMine) return false;
    if (selectedMonth !== 'all') {
      return e.timestamp.startsWith(selectedMonth);
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Expense Form Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="border-b border-slate-100 pb-3 flex items-center gap-2.5">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 font-['Kanit']">
              หน้าแจ้งค่าใช้จ่าย & ใบเสร็จ
            </h3>
            <p className="text-xs text-slate-500">
              เลือกประเภทค่าใช้จ่าย ระบุจำนวนเงิน และอัปโหลดรูปใบเสร็จ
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
          {/* Expense Category Radio/Grid Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              ประเภทค่าใช้จ่าย <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(Object.keys(categoryLabels) as ExpenseCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  id={`expense-cat-${cat}`}
                  onClick={() => setCategory(cat)}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2 transition-all text-xs font-medium ${
                    category === cat
                      ? 'border-blue-600 bg-blue-50/80 text-blue-900 shadow-sm ring-1 ring-blue-500'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-lg">{categoryLabels[cat].icon}</span>
                  <span className="font-['Kanit'] truncate">{categoryLabels[cat].label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Amount input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              จำนวนเงิน (บาท) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="expense-amount-input"
                type="number"
                min="1"
                step="1"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="เช่น 2800"
                className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-mono"
              />
              <div className="absolute left-3 top-3.5 text-slate-400 font-bold">฿</div>
              <div className="absolute right-3 top-3.5 text-xs text-slate-400 font-medium">บาท</div>
            </div>
          </div>

          {/* Payment Type Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ประเภทการจ่ายเงิน <span className="text-red-500">*</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                id="type-company-reserve-btn"
                onClick={() => setPaymentType('company_reserve')}
                className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                  paymentType === 'company_reserve'
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-900 font-semibold shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="text-xs font-bold font-['Kanit']">💳 เงินสำรองบริษัท</div>
                <div className="text-[10px] text-slate-500">ใช้เงินสด/บัตรเติมน้ำมันบริษัท</div>
              </button>

              <button
                type="button"
                id="type-out-of-pocket-btn"
                onClick={() => setPaymentType('out_of_pocket')}
                className={`p-3 rounded-xl border text-left flex items-center gap-2 transition-all ${
                  paymentType === 'out_of_pocket'
                    ? 'border-purple-500 bg-purple-50 text-purple-900 font-semibold shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="text-xs font-bold font-['Kanit']">💵 สำรองจ่ายเอง (ขอเบิก)</div>
                <div className="text-[10px] text-slate-500">คนขับออกเงินล่วงหน้าเพื่อขอเบิกคืน</div>
              </button>
            </div>
          </div>

          {/* Receipt Image Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              รูปภาพใบเสร็จ / สลิปโอนเงิน (Receipt Photo)
            </label>
            <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-2xl p-4 text-center bg-slate-50/50 transition-colors relative">
              {receiptImage ? (
                <div className="space-y-2">
                  <div className="relative inline-block max-w-[200px] rounded-lg overflow-hidden border border-slate-200 shadow-sm">
                    <img src={receiptImage} alt="Receipt preview" className="w-full h-auto object-cover max-h-48" />
                    <button
                      type="button"
                      onClick={() => setReceiptImage(undefined)}
                      className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full text-xs shadow-md"
                      title="ลบรูปภาพ"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-xs text-emerald-600 font-medium flex items-center justify-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    แนบรูปใบเสร็จเรียบร้อยแล้ว
                  </div>
                </div>
              ) : (
                <div className="space-y-2 py-2">
                  <div className="w-10 h-10 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-blue-600">กดอัปโหลดรูปใบเสร็จ</span> หรือ ถ่ายภาพใบเสร็จ
                  </div>
                  <p className="text-[10px] text-slate-400">รองรับไฟล์ JPG, PNG</p>
                </div>
              )}

              <input
                id="receipt-file-input"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            {!receiptImage && (
              <button
                type="button"
                onClick={() => setReceiptImage(SAMPLE_RECEIPT_IMAGE)}
                className="mt-1.5 text-[11px] text-blue-600 underline font-medium hover:text-blue-800"
              >
                + ใช้รูปใบเสร็จตัวอย่างระบบ (สำหรับทดสอบ)
              </button>
            )}
          </div>

          {/* Note input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              หมายเหตุ / รายละเอียด
            </label>
            <input
              id="expense-note-input"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="เช่น เติมดีเซลเต็มถัง ปตท. กม.14, ค่าปะยางล้อหลังขวา"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-['Prompt']"
            />
          </div>

          <button
            type="submit"
            id="submit-expense-btn"
            disabled={isSubmitting}
            className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2 font-['Kanit'] disabled:opacity-50"
          >
            <FileText className="w-4 h-4" />
            <span>บันทึกแจ้งค่าใช้จ่าย</span>
          </button>
        </form>
      </div>

      {/* History of expense claims */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
        <h4 className="text-sm font-bold text-slate-900 font-['Kanit'] flex items-center gap-2">
          <Clock className="w-4 h-4 text-slate-500" />
          <span>รายการแจ้งค่าใช้จ่ายของท่าน ({myExpenses.length} รายการ)</span>
        </h4>

        {myExpenses.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs">
            ยังไม่มีรายการแจ้งค่าใช้จ่าย
          </div>
        ) : (
          <div className="space-y-2.5">
            {myExpenses.map((exp) => (
              <div
                key={exp.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm font-mono">
                      ฿{exp.amount.toLocaleString()}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 font-medium text-[10px]">
                      {categoryLabels[exp.category]?.label}
                    </span>
                  </div>
                  <div className="text-slate-600 line-clamp-1">{exp.note || 'ไม่มีหมายเหตุ'}</div>
                  <div className="text-[10px] text-slate-400 flex items-center gap-2">
                    <span>{new Date(exp.timestamp).toLocaleString('th-TH')}</span>
                    <span>•</span>
                    <span>{exp.paymentType === 'company_reserve' ? 'เงินสำรองบริษัท' : 'สำรองจ่ายเอง'}</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0 space-y-1">
                  {exp.status === 'approved' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[11px]">
                      <CheckCircle className="w-3.5 h-3.5" />
                      อนุมัติแล้ว
                    </span>
                  )}
                  {exp.status === 'rejected' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-bold text-[11px]">
                      <XCircle className="w-3.5 h-3.5" />
                      ปฏิเสธ
                    </span>
                  )}
                  {exp.status === 'pending' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px]">
                      <Clock className="w-3.5 h-3.5" />
                      รอตรวจสอบ
                    </span>
                  )}
                  {exp.receiptImageUrl && (
                    <div className="text-[10px] text-blue-600 font-medium flex items-center justify-end gap-1">
                      <ImageIcon className="w-3 h-3" />
                      <span>มีรูปใบเสร็จ</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
