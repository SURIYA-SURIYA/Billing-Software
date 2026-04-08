export interface Category {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  sortOrder: number;
}

export interface MenuItem {
  id: number;
  categoryId: number;
  categoryName?: string;
  name: string;
  price: number;
  isAvailable: boolean;
  skuCode?: string;
  sortOrder: number;
}

export interface BillItemInput {
  menuItemId: number;
  quantity: number;
  itemName?: string;
  unitPrice?: number;
}

export interface BillItem {
  id: number;
  menuItemId: number;
  itemName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Bill {
  id: number;
  billNumber: string;
  billDate: string;
  subtotalAmount: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  paymentMode: string;
  notes?: string;
  isVoid: boolean;
  items: BillItem[];
}

export interface PrinterSetting {
  id: number;
  name: string;
  bluetoothMac: string;
  isDefault: boolean;
  lastTestedAt?: string;
}

export interface Shop {
  id: number;
  name: string;
  addressLine: string;
  footerText: string;
}

export interface DailyReport {
  date: string;
  totalSalesAmount: number;
  totalBills: number;
  totalItemsSold: number;
}

export interface TopItem {
  menuItemId: number;
  itemName: string;
  totalQuantity: number;
}

export interface ItemSalesReport {
  menuItemId: number;
  itemName: string;
  totalQuantity: number;
  totalAmount: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}
