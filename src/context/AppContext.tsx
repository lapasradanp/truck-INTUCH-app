import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  DriverProfile,
  CheckInRecord,
  AdvanceRequest,
  ExpenseRecord,
  CheckInStatusType,
  PaymentMethod,
  ExpenseCategory,
  ExpensePaymentType,
  ApprovalStatus
} from '../types';
import {
  INITIAL_DRIVERS,
  INITIAL_CHECKINS,
  INITIAL_ADVANCES,
  INITIAL_EXPENSES
} from '../data/initialData';

interface AppContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  isAdminAuthenticated: boolean;
  loginAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;
  isShareModalOpen: boolean;
  setShareModalOpen: (open: boolean) => void;
  
  selectedMonth: string; // e.g. '2026-07', '2026-06', 'all'
  setSelectedMonth: (month: string) => void;
  
  drivers: DriverProfile[];
  currentDriver: DriverProfile | undefined;
  updateDriver: (updated: DriverProfile) => void;
  addDriver: (newDriver: Omit<DriverProfile, 'id'>) => void;
  deleteDriver: (id: string) => void;
  
  checkIns: CheckInRecord[];
  addCheckIn: (statusType: CheckInStatusType, note: string, lat: number, lng: number, addressName?: string) => Promise<void>;
  
  advances: AdvanceRequest[];
  addAdvance: (amount: number, paymentMethod: PaymentMethod, bankAccount: string, bankName: string, reason: string) => Promise<void>;
  reviewAdvance: (id: string, status: ApprovalStatus, adminNote?: string, paymentSlipUrl?: string) => void;
  attachAdvanceSlip: (id: string, paymentSlipUrl: string) => void;
  
  expenses: ExpenseRecord[];
  addExpense: (category: ExpenseCategory, amount: number, paymentType: ExpensePaymentType, receiptImageUrl: string | undefined, note: string) => Promise<void>;
  reviewExpense: (id: string, status: ApprovalStatus, adminNote?: string) => void;
  attachExpenseSlip: (id: string, paymentSlipUrl: string) => void;

  exportDataCSV: (type: 'advances' | 'expenses' | 'checkins') => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  DRIVERS: 'truck_app_drivers_v1',
  CHECKINS: 'truck_app_checkins_v1',
  ADVANCES: 'truck_app_advances_v1',
  EXPENSES: 'truck_app_expenses_v1',
  CURRENT_USER: 'truck_app_user_v1',
  ADMIN_AUTHED: 'truck_app_admin_authed_v1'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem(LOCAL_STORAGE_KEYS.ADMIN_AUTHED) === 'true';
  });

  const [isShareModalOpen, setShareModalOpen] = useState(false);

  // Selected Month filter: e.g. '2026-07', '2026-06', 'all'
  const [selectedMonth, setSelectedMonth] = useState<string>('2026-07');

  // Load from local storage or fallback to initial data
  const [drivers, setDrivers] = useState<DriverProfile[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.DRIVERS);
    return saved ? JSON.parse(saved) : INITIAL_DRIVERS;
  });

  const [checkIns, setCheckIns] = useState<CheckInRecord[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CHECKINS);
    return saved ? JSON.parse(saved) : INITIAL_CHECKINS;
  });

  const [advances, setAdvances] = useState<AdvanceRequest[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.ADVANCES);
    return saved ? JSON.parse(saved) : INITIAL_ADVANCES;
  });

  const [expenses, setExpenses] = useState<ExpenseRecord[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.EXPENSES);
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const getRoleFromURL = (): 'admin' | 'driver' | null => {
    const path = window.location.pathname.toLowerCase();
    const search = window.location.search.toLowerCase();
    const hash = window.location.hash.toLowerCase();

    if (path.includes('/admin') || search.includes('role=admin') || search.includes('mode=admin') || hash === '#admin') {
      return 'admin';
    }
    if (path.includes('/driver') || search.includes('role=driver') || search.includes('mode=driver') || hash === '#driver') {
      return 'driver';
    }
    return null;
  };

  const [currentUser, setCurrentUser] = useState<User>(() => {
    // Check URL route first
    const roleFromUrl = getRoleFromURL();
    if (roleFromUrl === 'admin') {
      return {
        id: 'usr-admin-1',
        email: 'admin@truck.co.th',
        name: 'ผู้ดูแลระบบ (Admin)',
        role: 'admin'
      };
    } else if (roleFromUrl === 'driver') {
      return {
        id: 'usr-driver-1',
        email: INITIAL_DRIVERS[0].email,
        name: INITIAL_DRIVERS[0].name,
        role: 'driver',
        driverProfileId: INITIAL_DRIVERS[0].id
      };
    }

    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.CURRENT_USER);
    if (saved) return JSON.parse(saved);
    // Default to Driver 1 for quick testing
    return {
      id: 'usr-driver-1',
      email: INITIAL_DRIVERS[0].email,
      name: INITIAL_DRIVERS[0].name,
      role: 'driver',
      driverProfileId: INITIAL_DRIVERS[0].id
    };
  });

  // Handle URL route changes
  useEffect(() => {
    const handleRouteChange = () => {
      const roleFromUrl = getRoleFromURL();
      if (roleFromUrl === 'admin') {
        setCurrentUser({
          id: 'usr-admin-1',
          email: 'admin@truck.co.th',
          name: 'ผู้ดูแลระบบ (Admin)',
          role: 'admin'
        });
      } else if (roleFromUrl === 'driver') {
        const firstDriver = drivers[0] || INITIAL_DRIVERS[0];
        setCurrentUser({
          id: `usr-driver-${firstDriver.id}`,
          email: firstDriver.email,
          name: firstDriver.name,
          role: 'driver',
          driverProfileId: firstDriver.id
        });
      }
    };

    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [drivers]);

  const loginAdmin = (passcode: string) => {
    if (passcode === 'admin1234' || passcode === '1234') {
      setIsAdminAuthenticated(true);
      localStorage.setItem(LOCAL_STORAGE_KEYS.ADMIN_AUTHED, 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.ADMIN_AUTHED);
    const firstDriver = drivers[0] || INITIAL_DRIVERS[0];
    setCurrentUser({
      id: `usr-driver-${firstDriver.id}`,
      email: firstDriver.email,
      name: firstDriver.name,
      role: 'driver',
      driverProfileId: firstDriver.id
    });
    window.location.hash = '#driver';
  };

  // Current active driver profile if user is a driver
  const currentDriver = drivers.find(d => d.id === currentUser.driverProfileId) || drivers[0];

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.DRIVERS, JSON.stringify(drivers));
  }, [drivers]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CHECKINS, JSON.stringify(checkIns));
  }, [checkIns]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.ADVANCES, JSON.stringify(advances));
  }, [advances]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
  }, [currentUser]);

  // Driver CRUD operations (Admin feature: Edit driver details)
  const updateDriver = (updated: DriverProfile) => {
    setDrivers(prev => prev.map(d => d.id === updated.id ? updated : d));
  };

  const addDriver = (newDriverData: Omit<DriverProfile, 'id'>) => {
    const newId = `drv-${Date.now().toString().slice(-4)}`;
    const newDriver: DriverProfile = {
      ...newDriverData,
      id: newId
    };
    setDrivers(prev => [newDriver, ...prev]);
  };

  const deleteDriver = (id: string) => {
    setDrivers(prev => prev.filter(d => d.id !== id));
  };

  // Check-In logic
  const addCheckIn = async (
    statusType: CheckInStatusType,
    note: string,
    latitude: number,
    longitude: number,
    addressName?: string
  ) => {
    const activeDriver = currentDriver || drivers[0];
    const newRecord: CheckInRecord = {
      id: `chk-${Date.now()}`,
      driverId: activeDriver.id,
      driverName: activeDriver.name,
      truckPlate: activeDriver.truckPlate,
      statusType,
      note,
      latitude,
      longitude,
      addressName: addressName || 'พิกัด GPS ณ เวลาเช็คอิน',
      timestamp: new Date().toISOString()
    };

    setCheckIns(prev => [newRecord, ...prev]);

    // Also update last location on DriverProfile
    setDrivers(prev => prev.map(d => {
      if (d.id === activeDriver.id) {
        return {
          ...d,
          lastLocation: {
            latitude,
            longitude,
            updatedAt: newRecord.timestamp,
            addressName: newRecord.addressName,
            statusType
          }
        };
      }
      return d;
    }));
  };

  // Advance Request logic
  const addAdvance = async (
    amount: number,
    paymentMethod: PaymentMethod,
    bankAccount: string,
    bankName: string,
    reason: string
  ) => {
    const activeDriver = currentDriver || drivers[0];
    const newReq: AdvanceRequest = {
      id: `adv-${Date.now()}`,
      driverId: activeDriver.id,
      driverName: activeDriver.name,
      truckPlate: activeDriver.truckPlate,
      amount,
      paymentMethod,
      bankAccount,
      bankName,
      reason,
      status: 'pending',
      timestamp: new Date().toISOString()
    };
    setAdvances(prev => [newReq, ...prev]);
  };

  const reviewAdvance = (id: string, status: ApprovalStatus, adminNote?: string, paymentSlipUrl?: string) => {
    setAdvances(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          adminNote: adminNote || (status === 'approved' ? 'อนุมัติเรียบร้อย' : 'ปฏิเสธรายการ'),
          paymentSlipUrl: paymentSlipUrl || item.paymentSlipUrl,
          paymentSlipUploadedAt: paymentSlipUrl ? new Date().toISOString() : item.paymentSlipUploadedAt,
          reviewedAt: new Date().toISOString()
        };
      }
      return item;
    }));
  };

  const attachAdvanceSlip = (id: string, paymentSlipUrl: string) => {
    setAdvances(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          paymentSlipUrl,
          paymentSlipUploadedAt: new Date().toISOString()
        };
      }
      return item;
    }));
  };

  // Expense Claim logic
  const addExpense = async (
    category: ExpenseCategory,
    amount: number,
    paymentType: ExpensePaymentType,
    receiptImageUrl: string | undefined,
    note: string
  ) => {
    const activeDriver = currentDriver || drivers[0];
    const newExp: ExpenseRecord = {
      id: `exp-${Date.now()}`,
      driverId: activeDriver.id,
      driverName: activeDriver.name,
      truckPlate: activeDriver.truckPlate,
      category,
      amount,
      paymentType,
      receiptImageUrl,
      note,
      status: 'pending',
      timestamp: new Date().toISOString()
    };
    setExpenses(prev => [newExp, ...prev]);
  };

  const reviewExpense = (id: string, status: ApprovalStatus, adminNote?: string) => {
    setExpenses(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          adminNote: adminNote || (status === 'approved' ? 'ตรวจสอบเอกสารเรียบร้อย' : 'ปฏิเสธรายการ'),
          reviewedAt: new Date().toISOString()
        };
      }
      return item;
    }));
  };

  const attachExpenseSlip = (id: string, paymentSlipUrl: string) => {
    setExpenses(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          paymentSlipUrl
        };
      }
      return item;
    }));
  };

  // Export CSV
  const exportDataCSV = (type: 'advances' | 'expenses' | 'checkins') => {
    let headers: string[] = [];
    let rows: (string | number)[][] = [];
    let filename = `export_${type}_${new Date().toISOString().slice(0, 10)}.csv`;

    if (type === 'advances') {
      headers = ['ID', 'วันที่', 'คนขับ', 'ทะเบียนรถ', 'จำนวนเงิน(บาท)', 'วิธีรับเงิน', 'ธนาคาร/เลขบัญชี', 'เหตุผล', 'สถานะ', 'หมายเหตุแอดมิน'];
      rows = advances.map(a => [
        a.id,
        new Date(a.timestamp).toLocaleString('th-TH'),
        a.driverName,
        a.truckPlate,
        a.amount,
        a.paymentMethod === 'transfer' ? 'โอนเงิน' : 'เงินสด',
        `${a.bankName} ${a.bankAccount}`,
        `"${a.reason.replace(/"/g, '""')}"`,
        a.status === 'approved' ? 'อนุมัติ' : a.status === 'rejected' ? 'ปฏิเสธ' : 'รอตรวจสอบ',
        `"${(a.adminNote || '').replace(/"/g, '""')}"`
      ]);
    } else if (type === 'expenses') {
      headers = ['ID', 'วันที่', 'คนขับ', 'ทะเบียนรถ', 'หมวดหมู่', 'จำนวนเงิน(บาท)', 'ประเภทการจ่าย', 'หมายเหตุ', 'สถานะ', 'หมายเหตุแอดมิน'];
      rows = expenses.map(e => [
        e.id,
        new Date(e.timestamp).toLocaleString('th-TH'),
        e.driverName,
        e.truckPlate,
        e.category,
        e.amount,
        e.paymentType === 'company_reserve' ? 'เงินสำรองบริษัท' : 'สำรองจ่ายเอง',
        `"${(e.note || '').replace(/"/g, '""')}"`,
        e.status === 'approved' ? 'อนุมัติ' : e.status === 'rejected' ? 'ปฏิเสธ' : 'รอตรวจสอบ',
        `"${(e.adminNote || '').replace(/"/g, '""')}"`
      ]);
    } else {
      headers = ['ID', 'วันที่', 'คนขับ', 'ทะเบียนรถ', 'สถานะเช็คอิน', 'ละติจูด', 'ลองจิจูด', 'สถานที่/ที่อยู่', 'หมายเหตุ'];
      rows = checkIns.map(c => [
        c.id,
        new Date(c.timestamp).toLocaleString('th-TH'),
        c.driverName,
        c.truckPlate,
        c.statusType,
        c.latitude,
        c.longitude,
        `"${(c.addressName || '').replace(/"/g, '""')}"`,
        `"${(c.note || '').replace(/"/g, '""')}"`
      ]);
    }

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetAllData = () => {
    setDrivers(INITIAL_DRIVERS);
    setCheckIns(INITIAL_CHECKINS);
    setAdvances(INITIAL_ADVANCES);
    setExpenses(INITIAL_EXPENSES);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.DRIVERS);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.CHECKINS);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.ADVANCES);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.EXPENSES);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        isShareModalOpen,
        setShareModalOpen,
        selectedMonth,
        setSelectedMonth,
        drivers,
        currentDriver,
        updateDriver,
        addDriver,
        deleteDriver,
        checkIns,
        addCheckIn,
        advances,
        addAdvance,
        reviewAdvance,
        attachAdvanceSlip,
        expenses,
        addExpense,
        reviewExpense,
        attachExpenseSlip,
        exportDataCSV,
        resetAllData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
