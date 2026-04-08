Nice project idea 👌 This is a perfect POS POC to reuse later for other clients too.

I’ll break this into:

1. Overall architecture
2. MySQL database design
3. .NET Core Web API structure + endpoints (with request/response)
4. React + Vite + TS + Tailwind + Redux Toolkit structure
5. Redux slices + thunks (how to organize)
6. Reusable UI components (small modules)
7. Some performance & best-practice notes

---

## 1. Overall Architecture

**Stack**

* **Frontend**: React + TypeScript + Vite + Tailwind CSS + Redux Toolkit + Thunk
* **Backend**: ASP.NET Core Web API
* **DB**: MySQL (local on machine – offline-first)
* **Printer**: Bluetooth thermal printer handled by front-end (native bridge or JS lib), backend only stores printer config.

Data flow:

* UI (React) → Redux (sync UI state)
* Async logic via `createAsyncThunk` → call .NET API
* .NET API → MySQL (CRUD, reporting queries)
* Redux store caches results for dashboard, menu, reports.

---

## 2. MySQL Database Design (Essential Tables)

### 2.1. `shops` (App / Shop Settings)

```sql
CREATE TABLE shops (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  name         VARCHAR(100) NOT NULL,
  address_line TEXT,
  footer_text  VARCHAR(255),
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

> For single-shop POS, you’ll just use `id = 1`.

---

### 2.2. `categories`

```sql
CREATE TABLE categories (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  name         VARCHAR(100) NOT NULL,
  description  VARCHAR(255),
  is_active    TINYINT(1) NOT NULL DEFAULT 1,
  sort_order   INT NOT NULL DEFAULT 0,
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### 2.3. `menu_items`

```sql
CREATE TABLE menu_items (
  id             INT PRIMARY KEY AUTO_INCREMENT,
  category_id    INT NOT NULL,
  name           VARCHAR(150) NOT NULL,
  price          DECIMAL(10,2) NOT NULL,
  is_available   TINYINT(1) NOT NULL DEFAULT 1,
  sku_code       VARCHAR(50),                 -- optional
  sort_order     INT NOT NULL DEFAULT 0,
  created_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

---

### 2.4. `bills`

```sql
CREATE TABLE bills (
  id                INT PRIMARY KEY AUTO_INCREMENT,
  bill_number       VARCHAR(50) NOT NULL UNIQUE,    -- e.g. BRY-2025-000123
  bill_date         DATETIME NOT NULL,             -- bill creation time
  subtotal_amount   DECIMAL(10,2) NOT NULL,
  tax_amount        DECIMAL(10,2) NOT NULL,
  discount_amount   DECIMAL(10,2) NOT NULL,
  total_amount      DECIMAL(10,2) NOT NULL,
  payment_mode      VARCHAR(30) NOT NULL,          -- e.g. CASH, UPI, CARD
  notes             VARCHAR(255),
  is_void           TINYINT(1) NOT NULL DEFAULT 0,
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

### 2.5. `bill_items`

```sql
CREATE TABLE bill_items (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  bill_id      INT NOT NULL,
  menu_item_id INT NOT NULL,
  item_name    VARCHAR(150) NOT NULL,     -- copy of name at the time of billing
  unit_price   DECIMAL(10,2) NOT NULL,
  quantity     INT NOT NULL,
  line_total   DECIMAL(10,2) NOT NULL,    -- unit_price * quantity
  FOREIGN KEY (bill_id) REFERENCES bills(id),
  FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);
```

---

### 2.6. `printer_settings`

```sql
CREATE TABLE printer_settings (
  id                INT PRIMARY KEY AUTO_INCREMENT,
  name              VARCHAR(100),       -- e.g. “Biryani Printer”
  bluetooth_mac     VARCHAR(50),
  is_default        TINYINT(1) NOT NULL DEFAULT 1,
  last_tested_at    DATETIME,
  created_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

### 2.7. Optional: `backup_logs`

```sql
CREATE TABLE backup_logs (
  id           INT PRIMARY KEY AUTO_INCREMENT,
  file_name    VARCHAR(255),
  backup_type  VARCHAR(50),  -- e.g. “excel”, “sql_dump”
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

> Reports are computed; no separate table needed.

---

## 3. .NET Core Web API – Structure & Endpoints

### 3.1. Backend Folder Structure (Clean-ish, simple)

```text
src/
  BriyaniPos.Api/              # ASP.NET Core Web API (controllers, DTOs)
  BriyaniPos.Application/      # Services, business logic, use cases
  BriyaniPos.Domain/           # Entities, enums, base models
  BriyaniPos.Infrastructure/   # EF Core or Dapper, MySQL config, repositories
```

**Inside `BriyaniPos.Api`**

```text
Controllers/
  BillingController.cs
  MenuController.cs
  ReportsController.cs
  PrinterController.cs
  SettingsController.cs
  BackupController.cs

Models/
  Requests/
  Responses/

Filters/     # Global exception filter, validation
Middlewares/
```

**Inside `BriyaniPos.Application`**

```text
Interfaces/
  IBillingService.cs
  IMenuService.cs
  IReportsService.cs
  IPrinterService.cs
  ISettingsService.cs
  IBackupService.cs

Services/
  BillingService.cs
  MenuService.cs
  ReportsService.cs
  PrinterService.cs
  SettingsService.cs
  BackupService.cs

DTOs/
  BillingDto.cs
  MenuItemDto.cs
  ReportDto.cs
```

**Inside `BriyaniPos.Domain`**

```text
Entities/
  Shop.cs
  Category.cs
  MenuItem.cs
  Bill.cs
  BillItem.cs
  PrinterSetting.cs
```

**Inside `BriyaniPos.Infrastructure`**

```text
Persistence/
  PosDbContext.cs  (if EF Core)
  Migrations/

Repositories/
  GenericRepository.cs
  BillingRepository.cs
  MenuRepository.cs
```

---

### 3.2. API Contracts

I’ll give full detail for the main ones; others can follow same pattern.

---

#### 3.2.1. Menu Management

##### GET `/api/menu/categories`

* **Response 200**

```json
[
  {
    "id": 1,
    "name": "Biryani",
    "description": "Biryani varieties",
    "isActive": true,
    "sortOrder": 1
  }
]
```

---

##### POST `/api/menu/categories`

**Request**

```json
{
  "name": "Biryani",
  "description": "Biryani varieties",
  "sortOrder": 1
}
```

**Response 201**

```json
{
  "id": 1,
  "name": "Biryani",
  "description": "Biryani varieties",
  "isActive": true,
  "sortOrder": 1
}
```

---

##### PUT `/api/menu/categories/{id}`

**Request**

```json
{
  "name": "Biryani",
  "description": "Updated",
  "isActive": true,
  "sortOrder": 1
}
```

---

##### GET `/api/menu/items?categoryId=1&onlyAvailable=true`

**Response 200**

```json
[
  {
    "id": 10,
    "categoryId": 1,
    "categoryName": "Biryani",
    "name": "Chicken Biryani",
    "price": 180.00,
    "isAvailable": true,
    "skuCode": "CBR-REG",
    "sortOrder": 1
  }
]
```

---

##### POST `/api/menu/items`

**Request**

```json
{
  "categoryId": 1,
  "name": "Mutton Biryani",
  "price": 250.00,
  "isAvailable": true,
  "skuCode": "MBR-REG",
  "sortOrder": 2
}
```

**Response 201**

```json
{
  "id": 11,
  "categoryId": 1,
  "name": "Mutton Biryani",
  "price": 250.00,
  "isAvailable": true,
  "skuCode": "MBR-REG",
  "sortOrder": 2
}
```

---

##### PATCH `/api/menu/items/{id}/availability`

**Request**

```json
{
  "isAvailable": false
}
```

**Response**

```json
{
  "id": 11,
  "isAvailable": false
}
```

---

#### 3.2.2. Billing / POS

##### POST `/api/billing`

Create bill (from POS screen).

**Request**

```json
{
  "paymentMode": "CASH",
  "notes": "",
  "items": [
    {
      "menuItemId": 10,
      "quantity": 2
    },
    {
      "menuItemId": 11,
      "quantity": 1
    }
  ],
  "taxPercentage": 5.0,
  "discountAmount": 20.00
}
```

> Service will:
>
> * Fetch item prices
> * Calculate subtotal, tax, total
> * Generate `bill_number` (e.g. `BRY-2025-000123`)

**Response 201**

```json
{
  "id": 123,
  "billNumber": "BRY-2025-000123",
  "billDate": "2025-12-06T20:35:00",
  "subtotalAmount": 610.00,
  "taxAmount": 30.50,
  "discountAmount": 20.00,
  "totalAmount": 620.50,
  "paymentMode": "CASH",
  "items": [
    {
      "id": 1,
      "menuItemId": 10,
      "itemName": "Chicken Biryani",
      "unitPrice": 180.00,
      "quantity": 2,
      "lineTotal": 360.00
    },
    {
      "id": 2,
      "menuItemId": 11,
      "itemName": "Mutton Biryani",
      "unitPrice": 250.00,
      "quantity": 1,
      "lineTotal": 250.00
    }
  ]
}
```

---

##### GET `/api/billing/{billNumber}`

For “View Bill” and “Reprint”.

**Response**

Same as above bill object.

---

##### GET `/api/billing/last`

For **Reprint last bill**.

**Response 200**

```json
{
  "id": 123,
  "billNumber": "BRY-2025-000123",
  "billDate": "2025-12-06T20:35:00",
  "totalAmount": 620.50,
  "items": [ /*...*/ ]
}
```

---

##### GET `/api/billing?date=2025-12-06`

For “View Today’s Bills” / “View All Bills (with filter)”.

**Response**

```json
[
  {
    "id": 120,
    "billNumber": "BRY-2025-000120",
    "billDate": "2025-12-06T10:15:00",
    "totalAmount": 340.00,
    "paymentMode": "UPI"
  },
  {
    "id": 123,
    "billNumber": "BRY-2025-000123",
    "billDate": "2025-12-06T20:35:00",
    "totalAmount": 620.50,
    "paymentMode": "CASH"
  }
]
```

---

#### 3.2.3. Reports

##### GET `/api/reports/daily?date=2025-12-06`

For **Today’s Sales**, **Total Bills**, **Total Items sold**.

**Response**

```json
{
  "date": "2025-12-06",
  "totalSalesAmount": 10230.50,
  "totalBills": 48,
  "totalItemsSold": 132
}
```

---

##### GET `/api/reports/top-items?from=2025-12-01&to=2025-12-31&limit=3`

For “Top 3 Selling Items”.

**Response**

```json
[
  {
    "menuItemId": 10,
    "itemName": "Chicken Biryani",
    "totalQuantity": 85
  },
  {
    "menuItemId": 11,
    "itemName": "Mutton Biryani",
    "totalQuantity": 60
  },
  {
    "menuItemId": 15,
    "itemName": "Chicken 65",
    "totalQuantity": 40
  }
]
```

---

##### GET `/api/reports/items?from=2025-12-01&to=2025-12-31`

For “Total quantity sold by each item”.

**Response**

```json
[
  {
    "menuItemId": 10,
    "itemName": "Chicken Biryani",
    "totalQuantity": 85,
    "totalAmount": 15300.00
  },
  {
    "menuItemId": 11,
    "itemName": "Mutton Biryani",
    "totalQuantity": 60,
    "totalAmount": 15000.00
  }
]
```

---

#### 3.2.4. Printer Settings

##### GET `/api/printer`

**Response**

```json
{
  "id": 1,
  "name": "Biryani Printer",
  "bluetoothMac": "00:11:22:33:44:55",
  "isDefault": true,
  "lastTestedAt": "2025-12-06T19:05:00"
}
```

---

##### POST `/api/printer`

**Request**

```json
{
  "name": "Biryani Printer",
  "bluetoothMac": "00:11:22:33:44:55",
  "isDefault": true
}
```

---

##### POST `/api/printer/test`

Front-end will actually attempt print; API only logs.

**Request**

```json
{
  "bluetoothMac": "00:11:22:33:44:55"
}
```

**Response**

```json
{
  "success": true,
  "message": "Test print initiated from client."
}
```

---

#### 3.2.5. App Settings

##### GET `/api/settings/shop`

**Response**

```json
{
  "id": 1,
  "name": "Briyani Restaurant",
  "addressLine": "No.10, Anna Nagar, Chennai",
  "footerText": "Thanks for dining with us!"
}
```

##### PUT `/api/settings/shop`

**Request**

```json
{
  "name": "Briyani Restaurant",
  "addressLine": "No.10, Anna Nagar, Chennai",
  "footerText": "Visit Again!"
}
```

---

#### 3.2.6. Backup

##### GET `/api/backup/export-excel?from=2025-12-01&to=2025-12-31`

* Returns a file stream (Excel) with bills and bill_items.
* Front-end triggers file download.

---

## 4. Frontend Structure (React + Vite + TS + Tailwind + RTK)

```text
src/
  app/
    store.ts
    hooks.ts           # useAppDispatch, useAppSelector
  features/
    billing/
      billingSlice.ts
      billingThunks.ts
      components/
        PosScreen.tsx
        BillItemRow.tsx
        QuantityStepper.tsx
    menu/
      menuSlice.ts
      menuThunks.ts
      components/
        MenuList.tsx
        MenuItemCard.tsx
        CategoryTabs.tsx
    reports/
      reportsSlice.ts
      reportsThunks.ts
      components/
        TodayReportCard.tsx
        ItemSalesTable.tsx
    dashboard/
      dashboardSlice.ts
      dashboardThunks.ts
      components/
        SummaryCards.tsx
        TopItemsList.tsx
        LastBillCard.tsx
    printer/
      printerSlice.ts
      printerThunks.ts
      components/
        PrinterSettingsForm.tsx
    settings/
      settingsSlice.ts
      settingsThunks.ts
      components/
        ShopSettingsForm.tsx
  components/
    layout/
      AppLayout.tsx
      Sidebar.tsx
      TopBar.tsx
    common/
      Button.tsx
      Modal.tsx
      Input.tsx
      Select.tsx
      DateRangePicker.tsx
      Loader.tsx
      EmptyState.tsx
  pages/
    DashboardPage.tsx
    PosPage.tsx
    MenuPage.tsx
    ReportsPage.tsx
    BillsPage.tsx
    PrinterPage.tsx
    SettingsPage.tsx
  routes/
    AppRouter.tsx
  utils/
    apiClient.ts        # axios instance / fetch wrapper
    dateUtils.ts
    numberUtils.ts
  types/
    api.ts              # shared TS interfaces for requests/responses
    models.ts           # Bill, BillItem, MenuItem, etc.
```

---

## 5. Redux Toolkit & Thunks (Pattern)

### 5.1. Example: `billingSlice.ts`

```ts
// features/billing/billingSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createBill, fetchLastBill } from "./billingThunks";
import { Bill, BillItemInput } from "../../types/models";

interface BillingState {
  currentItems: BillItemInput[];
  isLoading: boolean;
  lastBill: Bill | null;
  error?: string;
}

const initialState: BillingState = {
  currentItems: [],
  isLoading: false,
  lastBill: null
};

const billingSlice = createSlice({
  name: "billing",
  initialState,
  reducers: {
    addItemToBill(state, action: PayloadAction<BillItemInput>) {
      // push / merge quantity logic
    },
    updateItemQuantity(
      state,
      action: PayloadAction<{ menuItemId: number; quantity: number }>
    ) {
      // update quantity or remove if 0
    },
    removeItemFromBill(state, action: PayloadAction<number>) {
      // remove by menuItemId
    },
    clearCurrentBill(state) {
      state.currentItems = [];
    }
  },
  extraReducers: builder => {
    builder
      .addCase(createBill.pending, state => {
        state.isLoading = true;
        state.error = undefined;
      })
      .addCase(createBill.fulfilled, (state, action) => {
        state.isLoading = false;
        state.lastBill = action.payload;
        state.currentItems = [];
      })
      .addCase(createBill.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchLastBill.fulfilled, (state, action) => {
        state.lastBill = action.payload;
      });
  }
});

export const {
  addItemToBill,
  updateItemQuantity,
  removeItemFromBill,
  clearCurrentBill
} = billingSlice.actions;

export default billingSlice.reducer;
```

---

### 5.2. Example: `billingThunks.ts`

```ts
// features/billing/billingThunks.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import apiClient from "../../utils/apiClient";
import { RootState } from "../../app/store";
import { Bill } from "../../types/models";

export const createBill = createAsyncThunk<
  Bill,
  { paymentMode: string; notes?: string; taxPercentage: number; discountAmount: number },
  { state: RootState }
>("billing/createBill", async (payload, thunkApi) => {
  const state = thunkApi.getState();
  const items = state.billing.currentItems.map(i => ({
    menuItemId: i.menuItemId,
    quantity: i.quantity
  }));

  const response = await apiClient.post("/billing", {
    ...payload,
    items
  });

  return response.data;
});

export const fetchLastBill = createAsyncThunk<Bill>(
  "billing/fetchLastBill",
  async () => {
    const response = await apiClient.get("/billing/last");
    return response.data;
  }
);
```

> **Pattern**:
>
> * Keep **calculation-heavy logic** on backend for correctness.
> * Frontend only prepares item list & meta data.

---

## 6. Reusable UI Components (Small Modules)

Some reusable components you can design:

* **Common**

  * `Button`, `IconButton`
  * `Input`, `NumberInput`
  * `Select`, `ToggleSwitch`
  * `Modal`, `ConfirmDialog`
  * `Card` (for dashboard tiles)
  * `Table`, `TableRow`, `TableCell`
  * `Tag` / `Badge` (for availability, payment status)
  * `SkeletonLoader`, `Spinner`
* **Dashboard**

  * `SummaryCard` (for Today’s Sales, Total Bills, Items Sold)
  * `TopItemsList`
  * `LastBillSummary`
* **POS Screen**

  * `BillItemRow`
  * `QuantityStepper`
  * `NumPad` (optional for touch devices)
  * `TotalsPanel` (Subtotal, Tax, Discount, Total)
* **Menu Management**

  * `CategoryTabs`
  * `MenuItemCard`
  * `MenuItemForm`
* **Reports**

  * `DateRangeFilter`
  * `ReportTable`
* **Settings**

  * `SettingsSection`
  * `PrinterSettingsForm`
  * `ShopSettingsForm`

Design all to be **stateless** where possible and connect them via props, keeping business logic in containers or hooks.

---

## 7. Performance & Best Practices

### Backend

* Use async EF Core / Dapper calls (`async/await`).
* Use **DTOs** (never expose entities directly).
* Validate inputs with `FluentValidation` or data annotations.
* Add a **global exception middleware** to return consistent error shapes.
* Add indexes on:

  * `bills.bill_date`
  * `bill_items.menu_item_id`
  * `bills.bill_number`

### Frontend

* Normalize data in Redux (e.g., `entities` map by id for menu items).
* Use `createSelector` from Reselect for derived data (e.g., totals).
* Keep POS UI **local state** (like active tab, search text) in component/state, not Redux.
* Split code by feature using React.lazy if app grows.
* Memoize heavy components with `React.memo`.

---

If you want, next step I can:

* Convert this into a **full API spec document** (Markdown)
* Or design the **exact screen-level UI flow** for each page (Dashboard, POS, Reports, Settings) with component lists and layout wireframes in text.





# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
"# Pos-Billing" 
