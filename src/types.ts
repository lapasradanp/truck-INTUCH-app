export type UserRole = 'driver' | 'admin';

export type CheckInStatusType = 'left_plant' | 'arrived_plant' | 'left_site' | 'arrived_site';

export type PaymentMethod = 'transfer' | 'cash';

export type ExpenseCategory = 'fuel' | 'repair' | 'tire' | 'equipment' | 'allowance' | 'other';

export type ExpensePaymentType = 'company_reserve' | 'out_of_pocket';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface DriverProfile {
  id: string;
  email: string;
  name: string;
  phone: string;
  truckPlate: string; // เช่น 82-4910
  truckModel: string; // เช่น HINO 500 Victor 10 ล้อ
  bankAccount: string;
  bankName: string;
  plantName: string; // เช่น แพลนท์บางนา, แพลนท์ระยอง
  status: 'active' | 'inactive';
  baseSalary?: number; // เงินเดือนตั้งต้นของคนขับ (บาท)
  avatarUrl?: string;
  lastLocation?: {
    latitude: number;
    longitude: number;
    updatedAt: string;
    addressName?: string;
    statusType?: CheckInStatusType;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  driverProfileId?: string; // If role === 'driver'
}

export interface CheckInRecord {
  id: string;
  driverId: string;
  driverName: string;
  truckPlate: string;
  statusType: CheckInStatusType;
  note?: string;
  latitude: number;
  longitude: number;
  addressName?: string;
  timestamp: string;
}

export interface AdvanceRequest {
  id: string;
  driverId: string;
  driverName: string;
  truckPlate: string;
  amount: number;
  paymentMethod: PaymentMethod;
  bankAccount: string;
  bankName: string;
  reason: string;
  status: ApprovalStatus;
  adminNote?: string;
  paymentSlipUrl?: string; // สลิปโอนเงินที่แอนมินแนบส่งให้คนขับ
  paymentSlipUploadedAt?: string;
  timestamp: string;
  reviewedAt?: string;
}

export interface ExpenseRecord {
  id: string;
  driverId: string;
  driverName: string;
  truckPlate: string;
  category: ExpenseCategory;
  amount: number;
  paymentType: ExpensePaymentType;
  receiptImageUrl?: string;
  note?: string;
  status: ApprovalStatus;
  adminNote?: string;
  paymentSlipUrl?: string; // สลิปเงินคืนที่แอดมินแนบ
  timestamp: string;
  reviewedAt?: string;
}

export interface SystemStats {
  totalDrivers: number;
  activeDrivers: number;
  pendingAdvances: number;
  pendingExpenses: number;
  totalAdvancesMonth: number;
  totalExpensesMonth: number;
}
