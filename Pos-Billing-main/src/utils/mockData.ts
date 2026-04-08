import type { Category, MenuItem, Bill, PrinterSetting, Shop } from "../types/models";

// Mock data for development
export const mockCategories: Category[] = [
  {
    id: 1,
    name: "Biryani",
    description: "Fragrant rice dishes",
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Curries",
    description: "Traditional curries",
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Starters",
    description: "Appetizers",
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 4,
    name: "Breads",
    description: "Indian breads",
    isActive: true,
    sortOrder: 4,
  },
];

export const mockMenuItems: MenuItem[] = [
  {
    id: 10,
    categoryId: 1,
    categoryName: "Biryani",
    name: "Chicken Biryani",
    price: 180.0,
    isAvailable: true,
    skuCode: "CBR-REG",
    sortOrder: 1,
  },
  {
    id: 11,
    categoryId: 1,
    categoryName: "Biryani",
    name: "Mutton Biryani",
    price: 250.0,
    isAvailable: true,
    skuCode: "MBR-REG",
    sortOrder: 2,
  },
  {
    id: 12,
    categoryId: 1,
    categoryName: "Biryani",
    name: "Prawns Biryani",
    price: 300.0,
    isAvailable: true,
    skuCode: "PBR-REG",
    sortOrder: 3,
  },
  {
    id: 20,
    categoryId: 2,
    categoryName: "Curries",
    name: "Butter Chicken",
    price: 220.0,
    isAvailable: true,
    skuCode: "BC-STD",
    sortOrder: 1,
  },
  {
    id: 21,
    categoryId: 2,
    categoryName: "Curries",
    name: "Palak Paneer",
    price: 200.0,
    isAvailable: true,
    skuCode: "PP-STD",
    sortOrder: 2,
  },
  {
    id: 30,
    categoryId: 3,
    categoryName: "Starters",
    name: "Chicken 65",
    price: 150.0,
    isAvailable: true,
    skuCode: "C65-STD",
    sortOrder: 1,
  },
  {
    id: 31,
    categoryId: 3,
    categoryName: "Starters",
    name: "Tandoori Chicken",
    price: 180.0,
    isAvailable: true,
    skuCode: "TC-STD",
    sortOrder: 2,
  },
  {
    id: 40,
    categoryId: 4,
    categoryName: "Breads",
    name: "Naan",
    price: 40.0,
    isAvailable: true,
    skuCode: "NAAN-1",
    sortOrder: 1,
  },
  {
    id: 41,
    categoryId: 4,
    categoryName: "Breads",
    name: "Roti",
    price: 30.0,
    isAvailable: true,
    skuCode: "ROTI-1",
    sortOrder: 2,
  },
];

export const mockPrinterSetting: PrinterSetting = {
  id: 1,
  name: "Biryani Printer",
  bluetoothMac: "00:11:22:33:44:55",
  isDefault: true,
  lastTestedAt: new Date().toISOString(),
};

export const mockShop: Shop = {
  id: 1,
  name: "Briyani Restaurant",
  addressLine: "No.10, Anna Nagar, Chennai - 600040",
  footerText: "Thanks for dining with us! Visit Again Soon!",
};

let billCounter = 100;

export function generateBillNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const formattedCounter = String(++billCounter).padStart(6, "0");
  return `BRY-${year}-${formattedCounter}`;
}

export function getMockBill(): Bill {
  return {
    id: 123,
    billNumber: generateBillNumber(),
    billDate: new Date().toISOString(),
    subtotalAmount: 610.0,
    taxAmount: 30.5,
    discountAmount: 20.0,
    totalAmount: 620.5,
    paymentMode: "CASH",
    items: [
      {
        id: 1,
        menuItemId: 10,
        itemName: "Chicken Biryani",
        unitPrice: 180.0,
        quantity: 2,
        lineTotal: 360.0,
      },
      {
        id: 2,
        menuItemId: 11,
        itemName: "Mutton Biryani",
        unitPrice: 250.0,
        quantity: 1,
        lineTotal: 250.0,
      },
    ],
    isVoid: false,
  };
}
