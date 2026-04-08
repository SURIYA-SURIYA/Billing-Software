import type {
  Category,
  MenuItem,
  Bill,
  PrinterSetting,
  Shop,
  DailyReport,
  TopItem,
  ItemSalesReport,
} from "./models";

export interface CreateBillRequest {
  paymentMode: string;
  notes?: string;
  items: Array<{
    menuItemId: number;
    quantity: number;
  }>;
  taxPercentage: number;
  discountAmount: number;
}

export interface CreateCategoryRequest {
  name: string;
  description: string;
  sortOrder?: number;
}

export interface UpdateCategoryRequest extends CreateCategoryRequest {
  isActive?: boolean;
}

export interface CreateMenuItemRequest {
  categoryId: number;
  name: string;
  price: number;
  isAvailable?: boolean;
  skuCode?: string;
  sortOrder?: number;
}

export interface UpdateMenuItemRequest extends CreateMenuItemRequest {}

export interface CategoriesResponse extends Array<Category> {}

export interface MenuItemsResponse extends Array<MenuItem> {}

export interface BillResponse extends Bill {}

export interface PrinterSettingResponse extends PrinterSetting {}

export interface ShopResponse extends Shop {}

export interface DailyReportResponse extends DailyReport {}

export interface TopItemsResponse extends Array<TopItem> {}

export interface ItemSalesResponse extends Array<ItemSalesReport> {}
