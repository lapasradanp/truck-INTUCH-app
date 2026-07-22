import { DriverProfile, CheckInRecord, AdvanceRequest, ExpenseRecord } from '../types';

export const STATUS_CONFIG: Record<string, { label: string; bg: string; border: string; text: string; icon: string; description: string }> = {
  left_plant: {
    label: 'ออกจากแพลนท์แล้ว',
    bg: 'bg-amber-500 hover:bg-amber-600',
    border: 'border-amber-600',
    text: 'text-amber-700 bg-amber-50',
    icon: '🚚',
    description: 'รถออกจากแพลนท์ผสมคอนกรีต/คลังสินค้า มุ่งหน้าไปหน้างาน'
  },
  arrived_site: {
    label: 'ถึงหน้างานแล้ว',
    bg: 'bg-emerald-500 hover:bg-emerald-600',
    border: 'border-emerald-600',
    text: 'text-emerald-700 bg-emerald-50',
    icon: '🏗️',
    description: 'รถเดินทางถึงสถานที่ก่อสร้าง/หน้างานลูกค้าเรียบร้อยแล้ว'
  },
  left_site: {
    label: 'ออกจากหน้างานแล้ว',
    bg: 'bg-purple-500 hover:bg-purple-600',
    border: 'border-purple-600',
    text: 'text-purple-700 bg-purple-50',
    icon: '🚧',
    description: 'ปฏิบัติงานเสร็จสิ้น ออกเดินทางจากหน้างาน'
  },
  arrived_plant: {
    label: 'ถึงแพลนท์แล้ว',
    bg: 'bg-blue-500 hover:bg-blue-600',
    border: 'border-blue-600',
    text: 'text-blue-700 bg-blue-50',
    icon: '🏁',
    description: 'เดินทางกลับถึงแพลนท์ผสมคอนกรีต/ศูนย์กระจายสินค้า'
  }
};

export const INITIAL_DRIVERS: DriverProfile[] = [
  {
    id: 'drv-001',
    email: 'somchai@truck.co.th',
    name: 'นายสมชาย สายสืบ',
    phone: '081-234-5678',
    truckPlate: '82-4910 กรุงเทพฯ',
    truckModel: 'HINO 500 Victor 10 ล้อ',
    bankAccount: '123-4-56789-0',
    bankName: 'ธนาคารกสิกรไทย',
    plantName: 'แพลนท์บางนา-ตราด กม.14',
    status: 'active',
    baseSalary: 22000,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    lastLocation: {
      latitude: 13.6682,
      longitude: 100.7161,
      updatedAt: new Date(Date.now() - 15 * 60000).toISOString(),
      addressName: 'ถนนบางนา-ตราด กม.14 อ.บางพลี จ.สมุทรปราการ',
      statusType: 'left_plant'
    }
  },
  {
    id: 'drv-002',
    email: 'somsak@truck.co.th',
    name: 'นายสมศักดิ์ ใจดี',
    phone: '089-876-5432',
    truckPlate: '70-3821 ชลบุรี',
    truckModel: 'ISUZU GIGA 360 10 ล้อดัมพ์',
    bankAccount: '987-6-54321-0',
    bankName: 'ธนาคารไทยพาณิชย์',
    plantName: 'แพลนท์อมตะนคร ชลบุรี',
    status: 'active',
    baseSalary: 24000,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    lastLocation: {
      latitude: 13.4150,
      longitude: 101.0028,
      updatedAt: new Date(Date.now() - 45 * 60000).toISOString(),
      addressName: 'นิคมอุตสาหกรรมอมตะนคร อ.เมือง จ.ชลบุรี',
      statusType: 'arrived_site'
    }
  },
  {
    id: 'drv-003',
    email: 'worawut@truck.co.th',
    name: 'นายวรวุฒิ นานา',
    phone: '086-555-4321',
    truckPlate: '83-1102 ปทุมธานี',
    truckModel: 'FUSO FJ 2528 10 ล้อ',
    bankAccount: '456-1-23789-9',
    bankName: 'ธนาคารกรุงเทพ',
    plantName: 'แพลนท์รังสิต-คลองหลวง',
    status: 'active',
    baseSalary: 20500,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    lastLocation: {
      latitude: 14.0622,
      longitude: 100.6210,
      updatedAt: new Date(Date.now() - 120 * 60000).toISOString(),
      addressName: 'โครงการคอนโด รังสิต-คลองหนึ่ง จ.ปทุมธานี',
      statusType: 'left_site'
    }
  },
  {
    id: 'drv-004',
    email: 'prasert@truck.co.th',
    name: 'นายประเสริฐ เรืองฤทธิ์',
    phone: '092-111-2233',
    truckPlate: '80-9912 นครปฐม',
    truckModel: 'SCANIA P360 10 ล้อ',
    bankAccount: '789-0-12345-6',
    bankName: 'ธนาคารกรุงไทย',
    plantName: 'แพลนท์ศาลายา นครปฐม',
    status: 'inactive',
    baseSalary: 21000,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    lastLocation: {
      latitude: 13.7995,
      longitude: 100.3255,
      updatedAt: new Date(Date.now() - 360 * 60000).toISOString(),
      addressName: 'แพลนท์ศาลายา อ.พุทธมณฑล จ.นครปฐม',
      statusType: 'arrived_plant'
    }
  }
];

export const INITIAL_CHECKINS: CheckInRecord[] = [
  {
    id: 'chk-101',
    driverId: 'drv-001',
    driverName: 'นายสมชาย สายสืบ',
    truckPlate: '82-4910 กรุงเทพฯ',
    statusType: 'left_plant',
    note: 'ส่งคอนกรีตผสมเสร็จเที่ยวที่ 1 ไซต์งานไอดีโอ บางนา',
    latitude: 13.6682,
    longitude: 100.7161,
    addressName: 'แพลนท์บางนา-ตราด กม.14 สมุทรปราการ',
    timestamp: new Date(Date.now() - 15 * 60000).toISOString()
  },
  {
    id: 'chk-102',
    driverId: 'drv-002',
    driverName: 'นายสมศักดิ์ ใจดี',
    truckPlate: '70-3821 ชลบุรี',
    statusType: 'arrived_site',
    note: 'ถึงไซต์งานก่อสร้างโรงงานอมตะ เฟส 8 จ่อเทปูน',
    latitude: 13.4150,
    longitude: 101.0028,
    addressName: 'นิคมอมตะนคร ชลบุรี',
    timestamp: new Date(Date.now() - 45 * 60000).toISOString()
  },
  {
    id: 'chk-103',
    driverId: 'drv-003',
    driverName: 'นายวรวุฒิ นานา',
    truckPlate: '83-1102 ปทุมธานี',
    statusType: 'left_site',
    note: 'เทปูนเสร็จแล้ว ล้างโม้เรียบร้อย กำลังตีรถกลับแพลนท์',
    latitude: 14.0622,
    longitude: 100.6210,
    addressName: 'โครงการ รังสิต-คลองหนึ่ง ปทุมธานี',
    timestamp: new Date(Date.now() - 120 * 60000).toISOString()
  }
];

// Sample receipt SVG generator for fallback display
export const SAMPLE_RECEIPT_IMAGE = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='600' viewBox='0 0 400 600'><rect width='100%' height='100%' fill='%23f8fafc'/><rect x='20' y='20' width='360' height='560' rx='12' fill='%23ffffff' stroke='%23cbd5e1' stroke-width='2'/><text x='200' y='70' font-family='sans-serif' font-size='20' font-weight='bold' text-anchor='middle' fill='%231e293b'>ใบเสร็จรับเงิน / Tax Invoice</text><text x='200' y='100' font-family='sans-serif' font-size='14' text-anchor='middle' fill='%2364748b'>สถานีบริการน้ำมัน ปตท. สาขาบางนา</text><line x1='40' y1='120' x2='360' y2='120' stroke='%23e2e8f0' stroke-dasharray='4'/><text x='50' y='160' font-family='sans-serif' font-size='14' fill='%23475569'>วันที่: 21 ก.ค. 2026 14:30 น.</text><text x='50' y='190' font-family='sans-serif' font-size='14' fill='%23475569'>เลขที่ใบเสร็จ: BKK-889102</text><text x='50' y='220' font-family='sans-serif' font-size='14' fill='%23475569'>ทะเบียนรถ: 82-4910</text><line x1='40' y1='250' x2='360' y2='250' stroke='%23e2e8f0'/><text x='50' y='290' font-family='sans-serif' font-size='14' font-weight='bold' fill='%231e293b'>รายการ</text><text x='350' y='290' font-family='sans-serif' font-size='14' font-weight='bold' text-anchor='end' fill='%231e293b'>จำนวนเงิน (บาท)</text><text x='50' y='330' font-family='sans-serif' font-size='14' fill='%23334155'>น้ำมันดีเซล B7 (88.23 ลิตร)</text><text x='350' y='330' font-family='sans-serif' font-size='14' text-anchor='end' fill='%23334155'>2,800.00</text><line x1='40' y1='380' x2='360' y2='380' stroke='%23e2e8f0'/><text x='50' y='420' font-family='sans-serif' font-size='16' font-weight='bold' fill='%230f172a'>ราคารวมสุทธิ</text><text x='350' y='420' font-family='sans-serif' font-size='18' font-weight='bold' text-anchor='end' fill='%232563eb'>2,800.00 บาท</text><rect x='40' y='480' width='320' height='60' rx='8' fill='%23f1f5f9'/><text x='200' y='515' font-family='sans-serif' font-size='13' text-anchor='middle' fill='%2364748b'>[ ตรวจสอบสแกนใบเสร็จแล้ว ]</text></svg>";

export const SAMPLE_PAYMENT_SLIP_IMAGE = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='550' viewBox='0 0 400 550'><rect width='100%' height='100%' fill='%230f172a'/><rect x='15' y='15' width='370' height='520' rx='16' fill='%23ffffff'/><rect x='15' y='15' width='370' height='80' rx='16' fill='%2310b981'/><text x='200' y='50' font-family='sans-serif' font-size='20' font-weight='bold' text-anchor='middle' fill='%23ffffff'>โอนเงินสำเร็จ / Transfer Successful</text><text x='200' y='72' font-family='sans-serif' font-size='12' text-anchor='middle' fill='%23ecfdf5'>ธนาคารกสิกรไทย (K-Bank Direct)</text><circle cx='200' cy='125' r='24' fill='%23d1fae5'/><path d='M190 125 l7 7 l14 -14' stroke='%23059669' stroke-width='4' fill='none' stroke-linecap='round'/><text x='200' y='175' font-family='sans-serif' font-size='12' text-anchor='middle' fill='%2364748b'>จำนวนเงินโอน</text><text x='200' y='210' font-family='sans-serif' font-size='28' font-weight='bold' text-anchor='middle' fill='%230f172a'>฿1,500.00</text><line x1='35' y1='235' x2='365' y2='235' stroke='%23f1f5f9' stroke-width='2'/><text x='40' y='270' font-family='sans-serif' font-size='12' fill='%2364748b'>ผู้โอน:</text><text x='360' y='270' font-family='sans-serif' font-size='12' font-weight='bold' text-anchor='end' fill='%231e293b'>บจก. แพลนท์ คอนกรีต (แอดมิน)</text><text x='40' y='310' font-family='sans-serif' font-size='12' fill='%2364748b'>ผู้รับเงิน:</text><text x='360' y='310' font-family='sans-serif' font-size='12' font-weight='bold' text-anchor='end' fill='%231e293b'>นายสมชาย สายสืบ</text><text x='40' y='340' font-family='sans-serif' font-size='12' fill='%2364748b'>ธนาคารผู้รับ:</text><text x='360' y='340' font-family='sans-serif' font-size='12' text-anchor='end' fill='%23334155'>กสิกรไทย 123-4-56789-0</text><text x='40' y='380' font-family='sans-serif' font-size='12' fill='%2364748b'>วันที่โอน:</text><text x='360' y='380' font-family='sans-serif' font-size='12' text-anchor='end' fill='%23334155'>21 ก.ค. 2026 - 15:45 น.</text><text x='40' y='410' font-family='sans-serif' font-size='12' fill='%2364748b'>เลขที่อ้างอิง:</text><text x='360' y='410' font-family='sans-serif' font-size='11' font-family='monospace' text-anchor='end' fill='%232563eb'>2026072188941039</text><rect x='35' y='440' width='330' height='70' rx='10' fill='%23f8fafc' stroke='%23e2e8f0'/><text x='200' y='470' font-family='sans-serif' font-size='12' font-weight='bold' text-anchor='middle' fill='%23059669'>[ สลิปการโอนเงินได้รับการยืนยันโดยแอดมิน ]</text><text x='200' y='492' font-family='sans-serif' font-size='11' text-anchor='middle' fill='%2394a3b8'>สลิปถูกต้อง รหัสตรวจสอบ 88941039</text></svg>";

export const INITIAL_ADVANCES: AdvanceRequest[] = [
  {
    id: 'adv-201',
    driverId: 'drv-001',
    driverName: 'นายสมชาย สายสืบ',
    truckPlate: '82-4910 กรุงเทพฯ',
    amount: 1500,
    paymentMethod: 'transfer',
    bankAccount: '123-4-56789-0',
    bankName: 'ธนาคารกสิกรไทย',
    reason: 'เบิกค่าน้ำมันล่วงหน้าวิ่งงานต่างจังหวัด (เที่ยวฉะเชิงเทรา)',
    status: 'approved',
    adminNote: 'อนุมัติเรียบร้อย โอนเงินเข้าบัญชีเรียบร้อยแล้ว แนบสลิปโอนเงิน',
    paymentSlipUrl: SAMPLE_PAYMENT_SLIP_IMAGE,
    paymentSlipUploadedAt: new Date(Date.now() - 20 * 60000).toISOString(),
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    reviewedAt: new Date(Date.now() - 20 * 60000).toISOString()
  },
  {
    id: 'adv-202',
    driverId: 'drv-002',
    driverName: 'นายสมศักดิ์ ใจดี',
    truckPlate: '70-3821 ชลบุรี',
    amount: 800,
    paymentMethod: 'cash',
    bankAccount: '987-6-54321-0',
    bankName: 'ธนาคารไทยพาณิชย์',
    reason: 'เบิกเบี้ยเลี้ยงเดินทางและค่าทางด่วนดอนเมืองโทลล์เวย์',
    status: 'approved',
    adminNote: 'อนุมัติเรียบร้อย จ่ายเงินสดหน้าเคาน์เตอร์',
    timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
    reviewedAt: new Date(Date.now() - 120 * 60000).toISOString()
  }
];

export const INITIAL_EXPENSES: ExpenseRecord[] = [
  {
    id: 'exp-301',
    driverId: 'drv-001',
    driverName: 'นายสมชาย สายสืบ',
    truckPlate: '82-4910 กรุงเทพฯ',
    category: 'fuel',
    amount: 2800,
    paymentType: 'company_reserve',
    receiptImageUrl: SAMPLE_RECEIPT_IMAGE,
    note: 'เติมดีเซล B7 เต็มถัง ปั๊ม ปตท. กม.14',
    status: 'pending',
    timestamp: new Date(Date.now() - 60 * 60000).toISOString()
  },
  {
    id: 'exp-302',
    driverId: 'drv-003',
    driverName: 'นายวรวุฒิ นานา',
    truckPlate: '83-1102 ปทุมธานี',
    category: 'repair',
    amount: 1200,
    paymentType: 'out_of_pocket',
    receiptImageUrl: SAMPLE_RECEIPT_IMAGE,
    note: 'ปะยางหลังขวาฉุกเฉิน ร้านยางข้างทางรังสิต (สำรองจ่ายเองขอเบิกคืน)',
    status: 'pending',
    timestamp: new Date(Date.now() - 150 * 60000).toISOString()
  },
  {
    id: 'exp-303',
    driverId: 'drv-002',
    driverName: 'นายสมศักดิ์ ใจดี',
    truckPlate: '70-3821 ชลบุรี',
    category: 'allowance',
    amount: 350,
    paymentType: 'company_reserve',
    receiptImageUrl: SAMPLE_RECEIPT_IMAGE,
    note: 'ค่าอาหารเบี้ยเลี้ยงวิ่งงานข้ามคืน',
    status: 'approved',
    adminNote: 'อนุมัติเรียบร้อย บันทึกเข้าบัญชีค่าน้ำมัน/เบี้ยเลี้ยง',
    timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
    reviewedAt: new Date(Date.now() - 200 * 60000).toISOString()
  }
];
