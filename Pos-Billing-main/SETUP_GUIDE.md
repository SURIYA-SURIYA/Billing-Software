# POS Frontend Application

A modern, fully responsive Point of Sale (POS) system frontend built with React, TypeScript, Vite, Tailwind CSS, and Redux Toolkit.

## 🎯 Features

### ✅ Completed Features
- **Authentication**: Static login system (email: `admin@pos.com`, password: `admin123`)
- **Dashboard**: Real-time sales summary with top-selling items
- **POS Screen**: Full-featured billing interface with:
  - Category-based menu browsing
  - Add/remove items with quantity controls
  - Tax calculation
  - Discount management
  - Multiple payment modes (Cash, UPI, Card, Cheque)
  - Bill confirmation and printing
- **Menu Management**: 
  - Add new menu items
  - Edit existing items
  - Organize items by category
  - Set item availability
- **Reports**: 
  - Daily sales reporting
  - Bill listing and filtering
  - Export functionality
  - Date range filtering
- **Printer Settings**: 
  - Configure thermal printer settings
  - Test printer connectivity
  - Receipt template preview
- **Settings**: 
  - Shop configuration
  - Printer management
  - System backup options
  - System information display

### 🎨 UI Components
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **Rich Components**: Button, Input, Select, Modal, Card, Table, Badge, Loader, EmptyState
- **Color-coded UI**: Different color schemes for different sections
- **Smooth Animations**: Loading states and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd chat1POS

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── app/                 # Redux store configuration
│   ├── store.ts        # Store setup
│   └── hooks.ts        # Custom Redux hooks
├── components/
│   ├── common/         # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   ├── Card.tsx
│   │   ├── Table.tsx
│   │   ├── Badge.tsx
│   │   ├── Loader.tsx
│   │   └── EmptyState.tsx
│   └── layout/         # Layout components
│       ├── AppLayout.tsx
│       ├── Sidebar.tsx
│       └── TopBar.tsx
├── features/           # Feature-specific Redux slices
│   ├── billing/
│   ├── menu/
│   ├── reports/
│   ├── dashboard/
│   ├── printer/
│   └── settings/
├── pages/             # Page components
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── POSPage.tsx
│   ├── MenuPage.tsx
│   ├── ReportsPage.tsx
│   ├── PrinterPage.tsx
│   └── SettingsPage.tsx
├── routes/            # React Router configuration
│   ├── AppRouter.tsx
│   └── PrivateRoute.tsx
├── types/             # TypeScript interfaces
│   ├── models.ts
│   └── api.ts
├── utils/             # Utility functions
│   ├── apiClient.ts   # Axios configuration
│   ├── mockData.ts    # Mock data for development
│   ├── numberUtils.ts # Currency formatting
│   └── dateUtils.ts   # Date formatting
├── App.tsx            # Main App component
├── main.tsx           # React entry point
└── index.css          # Global styles with Tailwind
```

## 🔐 Authentication

### Demo Credentials
```
Email: admin@pos.com
Password: admin123
```

The authentication system uses static credentials for demonstration. This can be easily replaced with API-based authentication by:

1. Creating an auth slice in Redux
2. Replacing the static login logic in `LoginPage.tsx` with API calls
3. Storing JWT tokens in localStorage
4. Adding token refresh logic in the API client interceptors

## 📊 Mock Data

The application uses mock data for development:
- **Categories**: Biryani, Curries, Starters, Breads
- **Menu Items**: 9 sample items with prices
- **Bills**: Sample bill data for reports
- **Printer Settings**: Default thermal printer configuration
- **Shop Settings**: Restaurant information

All mock data is in `src/utils/mockData.ts` and can be easily replaced with API calls.

## 🔄 Redux State Management

### Slices
- **billing**: Current bill items, tax, discount, and payment mode
- **menu**: Categories and menu items
- **reports**: Report data and filters
- **dashboard**: Dashboard summary data
- **settings**: Shop and printer configuration

### Usage Example
```tsx
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addItemToBill } from '../features/billing/billingSlice';

function MyComponent() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.billing.currentItems);
  
  const handleAddItem = (item) => {
    dispatch(addItemToBill(item));
  };
}
```

## 🎯 Next Steps to Connect Backend

1. **Update API Client**:
   ```tsx
   // src/utils/apiClient.ts
   const API_BASE_URL = "https://your-api-server.com/api";
   ```

2. **Create Thunks** for async operations:
   ```tsx
   // src/features/menu/menuThunks.ts
   export const fetchCategories = createAsyncThunk(
     'menu/fetchCategories',
     async (_, { rejectWithValue }) => {
       try {
         const response = await apiClient.get('/menu/categories');
         return response.data;
       } catch (error) {
         return rejectWithValue(error.message);
       }
     }
   );
   ```

3. **Update Slices** to handle async actions
4. **Replace Mock Data** with API calls in components

## 📱 Responsive Design

The application is fully responsive:
- **Mobile**: Single column layout, hamburger menu
- **Tablet**: Two column layout, adaptive sidebar
- **Desktop**: Three column layout with fixed sidebar

## 🎨 Customization

### Colors
Update the theme in `tailwind.config.js`:
```js
colors: {
  primary: "#2563eb",      // Change to your brand color
  secondary: "#1e40af",
  success: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
}
```

### Branding
Update shop information in:
- `src/utils/mockData.ts` - Shop name and address
- `src/components/layout/Sidebar.tsx` - Sidebar title
- `src/pages/SettingsPage.tsx` - Shop settings form

## 📦 Dependencies

- **React 19**: UI library
- **React Router v6**: Client-side routing
- **Redux Toolkit**: State management
- **React-Redux**: Redux React bindings
- **Tailwind CSS**: Utility-first CSS
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **date-fns**: Date utilities

## 🧪 Development Tips

1. **Hot Module Replacement**: Changes auto-reload in browser
2. **Redux DevTools**: Install Redux DevTools browser extension
3. **React DevTools**: Install React DevTools browser extension
4. **Console Errors**: Check browser console for debugging

## 📝 License

This project is provided as-is for development and learning purposes.

## 🤝 Support

For feature requests or bug reports, please contact the development team.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
