import React, { useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import Select from "../components/common/Select";
import Loader from "../components/common/Loader";
import Modal from "../components/common/Modal";
import { formatCurrency, calculateTax, calculateTotal } from "../utils/numberUtils";
import { mockCategories, mockMenuItems, generateBillNumber } from "../utils/mockData";
import {
  Plus, 
  Minus, 
  Trash2, 
  Search,
  Filter,
  X,
  Printer,
  CreditCard,
  Wallet,
  Smartphone,
  QrCode,
  Tag,
  Percent,
  User,
  MessageSquare,
  Calculator,
  Check,
  AlertCircle,
  ShoppingCart,
  ChefHat,
  Utensils,
  Coffee
} from "lucide-react";

interface BillItem {
  menuItemId: number;
  itemName: string;
  price: number;
  quantity: number;
  category?: string;
  image?: string;
}

const POSPage: React.FC = () => {
  const [categories] = useState(mockCategories);
  const [menuItems] = useState(mockMenuItems);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [billItems, setBillItems] = useState<BillItem[]>([]);
  const [taxPercentage, setTaxPercentage] = useState(5);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [paymentMode, setPaymentMode] = useState("CASH");
  const [billNotes, setBillNotes] = useState("");
  const [showBillModal, setShowBillModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [activeView, setActiveView] = useState<"menu" | "orders" | "history">("menu");
  const [quickDiscounts] = useState([10, 20, 50, 100]);

  // Filter menu items based on search and category
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = !selectedCategoryId || item.categoryId === selectedCategoryId;
    const matchesSearch = !searchQuery || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.skuCode && item.skuCode.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Calculate bill totals
  const subtotal = billItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = calculateTax(subtotal, taxPercentage);
  const discount = discountAmount + (subtotal * discountPercentage / 100);
  const total = calculateTotal(subtotal, tax, discount);

  // Add item to bill with animation effect
  const addItemToBill = (menuItem: typeof menuItems[0]) => {
    const existingItem = billItems.find((item) => item.menuItemId === menuItem.id);
    
    // Animation effect
    const button = document.getElementById(`item-${menuItem.id}`);
    if (button) {
      button.classList.add('animate-pulse-glow');
      setTimeout(() => button.classList.remove('animate-pulse-glow'), 300);
    }

    if (existingItem) {
      existingItem.quantity += 1;
      setBillItems([...billItems]);
    } else {
      setBillItems([
        ...billItems,
        {
          menuItemId: menuItem.id,
          itemName: menuItem.name,
          price: menuItem.price,
          quantity: 1,
          category: menuItem.categoryName,
        },
      ]);
    }
  };

  // Update quantity with bounds checking
  const updateQuantity = (menuItemId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(menuItemId);
    } else {
      const item = billItems.find((item) => item.menuItemId === menuItemId);
      if (item) {
        item.quantity = quantity;
        setBillItems([...billItems]);
      }
    }
  };

  // Remove item with animation
  const removeItem = (menuItemId: number) => {
    setBillItems(billItems.filter((item) => item.menuItemId !== menuItemId));
  };

  // Clear entire bill
  const clearBill = () => {
    setBillItems([]);
    setDiscountAmount(0);
    setDiscountPercentage(0);
    setTaxPercentage(5);
    setCustomerName("");
    setTableNumber("");
    setBillNotes("");
  };

  // Apply quick discount
  const applyQuickDiscount = (amount: number) => {
    setDiscountAmount(amount);
    setDiscountPercentage(0);
  };

  // Handle bill creation
  const handleCreateBill = async () => {
    if (billItems.length === 0) {
      alert("Please add items to the bill");
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const billNumber = generateBillNumber();
      
      // Show success modal
      setShowBillModal(false);
      setLoading(false);
      
      // Create success notification
      alert(`✅ Bill ${billNumber} created successfully!\nTotal: ${formatCurrency(total)}`);
      
      // Reset form after successful bill
      clearBill();
    }, 1200);
  };

  // Get item category icon
  const getCategoryIcon = (categoryId: number) => {
    switch(categoryId) {
      case 1: return <ChefHat size={18} />;
      case 2: return <Utensils size={18} />;
      case 3: return <Coffee size={18} />;
      default: return <ShoppingCart size={18} />;
    }
  };

  // Get payment mode icon
  const getPaymentIcon = (mode: string) => {
    switch(mode) {
      case "CASH": return <Wallet size={18} />;
      case "UPI": return <Smartphone size={18} />;
      case "CARD": return <CreditCard size={18} />;
      case "QR": return <QrCode size={18} />;
      default: return <CreditCard size={18} />;
    }
  };

  return (
    <AppLayout title="POS Terminal">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-4">
        {/* Left Side - Menu & Items (2/3 width on desktop) */}
        <div className="lg:col-span-2 space-y-3">
          {/* Top Control Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg border border-slate-200">
            <div className="flex-1 w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Search items..."
                  className="w-full pl-9 pr-3 py-2 bg-white border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                variant={activeView === "menu" ? "primary" : "outline"}
                size="sm"
                onClick={() => setActiveView("menu")}
                className="flex-1 sm:flex-none"
              >
                Menu
              </Button>
              <Button
                variant={activeView === "orders" ? "primary" : "outline"}
                size="sm"
                onClick={() => setActiveView("orders")}
                className="flex-1 sm:flex-none"
              >
                Orders
              </Button>
              <Button
                variant="outline"
                size="sm"
                icon={<Filter size={16} />}
                className="hidden sm:flex"
              >
                Filter
              </Button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-3 min-w-max">
              <button
                onClick={() => setSelectedCategoryId(null)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                  selectedCategoryId === null
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <ShoppingCart size={18} />
                All Items
              </button>
              
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    selectedCategoryId === cat.id
                      ? "bg-gradient-to-r from-cyan-600 to-emerald-600 text-white shadow-lg"
                      : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {getCategoryIcon(cat.id)}
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <Card 
            title={`Available Items (${filteredItems.length})`}
            variant="elevated"
            className="h-[calc(100vh-350px)] lg:h-[calc(100vh-300px)]"
          >
            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-slate-200 to-slate-300 rounded-full flex items-center justify-center mb-4">
                  <AlertCircle className="text-slate-400" size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">No Items Found</h3>
                <p className="text-slate-500 mb-6">Try changing your search or filter</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategoryId(null);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 h-full overflow-y-auto p-1">
                {filteredItems.map((item) => (
                  <button
                    key={item.id}
                    id={`item-${item.id}`}
                    onClick={() => addItemToBill(item)}
                    disabled={!item.isAvailable}
                    className={`
                      group relative flex flex-col p-4 rounded-2xl border-2
                      transition-all duration-200
                      ${item.isAvailable
                        ? "border-slate-200 bg-white hover:border-blue-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer"
                        : "border-slate-100 bg-slate-50 opacity-60 cursor-not-allowed"
                      }
                      active:scale-95
                    `}
                  >
                    {/* Category Badge */}
                    <div className="absolute top-3 right-3">
                      <Badge 
                        variant="secondary" 
                        size="sm"
                        className="bg-gradient-to-r from-cyan-100 to-blue-100 text-cyan-700"
                      >
                        {getCategoryIcon(item.categoryId)}
                      </Badge>
                    </div>
                    
                    {/* Item Image/Icon */}
                    <div className={`w-12 h-12 rounded-xl mb-3 flex items-center justify-center ${
                      item.categoryId === 1 ? "bg-gradient-to-br from-amber-100 to-orange-100" :
                      item.categoryId === 2 ? "bg-gradient-to-br from-emerald-100 to-green-100" :
                      item.categoryId === 3 ? "bg-gradient-to-br from-rose-100 to-pink-100" :
                      "bg-gradient-to-br from-blue-100 to-cyan-100"
                    }`}>
                      <span className="text-xl">
                        {item.categoryId === 1 && "🍛"}
                        {item.categoryId === 2 && "🍲"}
                        {item.categoryId === 3 && "🍗"}
                        {(item.categoryId === 4 || !item.categoryId) && "🍞"}
                      </span>
                    </div>
                    
                    {/* Item Details */}
                    <div className="text-left flex-1">
                      <h4 className="font-bold text-slate-900 text-sm leading-tight mb-1 group-hover:text-blue-700">
                        {item.name}
                      </h4>
                      <p className="text-slate-500 text-xs mb-2 line-clamp-2">
                        SKU: {item.skuCode}
                      </p>
                    </div>
                    
                    {/* Price & Availability */}
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-bold text-lg text-blue-600">
                        {formatCurrency(item.price)}
                      </span>
                      {!item.isAvailable && (
                        <Badge variant="danger" size="sm">Sold Out</Badge>
                      )}
                    </div>
                    
                    {/* Add Button */}
                    <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 ${
                      item.isAvailable ? "opacity-0 group-hover:opacity-100" : "opacity-0"
                    } transition-opacity`}>
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center shadow-lg">
                        <Plus className="text-white" size={20} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Right Side - Bill Summary (1/3 width on desktop) */}
        <div className="lg:col-span-1">
          <Card 
            title="Current Bill"
            variant="elevated"
            className="sticky top-24 h-[calc(100vh-140px)] lg:h-[calc(100vh-120px)]"
            headerAction={
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">
                  {billItems.length} items
                </Badge>
                <button
                  onClick={clearBill}
                  className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                  title="Clear Bill"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            }
          >
            {/* Bill Items List */}
            <div className="flex-1 overflow-y-auto mb-4 max-h-[40vh] lg:max-h-[45vh]">
              {billItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-slate-100 to-slate-200 rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart className="text-slate-400" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-700 mb-2">Empty Bill</h3>
                  <p className="text-slate-500 text-sm">Add items from the menu to get started</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {billItems.map((item) => (
                    <div
                      key={item.menuItemId}
                      className="group flex items-center justify-between p-3 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-bold text-slate-900 truncate">{item.itemName}</h4>
                          {item.category && (
                            <Badge variant="secondary" size="sm">{item.category}</Badge>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">{formatCurrency(item.price)} each</span>
                          <span className="font-bold text-blue-600">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-3">
                        <div className="flex items-center gap-1 bg-white rounded-lg border border-slate-300">
                          <button
                            onClick={() => updateQuantity(item.menuItemId, item.quantity - 1)}
                            className="p-2 hover:bg-slate-100 text-slate-600 rounded-l-lg transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 font-bold text-slate-900 min-w-[40px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.menuItemId, item.quantity + 1)}
                            className="p-2 hover:bg-slate-100 text-slate-600 rounded-r-lg transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeItem(item.menuItemId)}
                          className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Customer & Table Info */}
            <div className="space-y-3 mb-4 p-3 bg-slate-50 rounded-xl">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    <User size={12} className="inline mr-1" />
                    Customer
                  </label>
                  <input
                    type="text"
                    placeholder="Walk-in"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    <Tag size={12} className="inline mr-1" />
                    Table
                  </label>
                  <input
                    type="text"
                    placeholder="Table #"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  <MessageSquare size={12} className="inline mr-1" />
                  Notes
                </label>
                <textarea
                  placeholder="Add special instructions..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                  rows={2}
                  value={billNotes}
                  onChange={(e) => setBillNotes(e.target.value)}
                />
              </div>
            </div>

            {/* Quick Discounts */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-slate-600 mb-2 flex items-center gap-1">
                <Percent size={12} />
                Quick Discount
              </label>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {quickDiscounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => applyQuickDiscount(amount)}
                    className={`px-3 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                      discountAmount === amount
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    ₹{amount}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setDiscountAmount(0);
                    setDiscountPercentage(0);
                  }}
                  className="px-3 py-2 rounded-lg font-medium whitespace-nowrap bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                >
                  <X size={14} className="inline" />
                </button>
              </div>
            </div>

            {/* Bill Summary */}
            <div className="space-y-2 mb-4 p-3 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal:</span>
                <span className="font-semibold">{formatCurrency(subtotal)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">Tax ({taxPercentage}%):</span>
                  <button
                    onClick={() => setTaxPercentage(taxPercentage === 5 ? 18 : 5)}
                    className="text-xs text-blue-600 hover:text-blue-700"
                  >
                    Change
                  </button>
                </div>
                <span className="font-semibold">{formatCurrency(tax)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">Discount:</span>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="₹"
                      className="w-16 px-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-blue-500"
                      value={discountAmount}
                      onChange={(e) => {
                        setDiscountAmount(parseFloat(e.target.value) || 0);
                        setDiscountPercentage(0);
                      }}
                    />
                    <span className="text-slate-400">|</span>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      step="1"
                      placeholder="%"
                      className="w-12 px-2 py-1 text-xs border border-slate-300 rounded focus:outline-none focus:border-blue-500"
                      value={discountPercentage}
                      onChange={(e) => {
                        setDiscountPercentage(parseFloat(e.target.value) || 0);
                        setDiscountAmount(0);
                      }}
                    />
                  </div>
                </div>
                <span className="font-semibold">-{formatCurrency(discount)}</span>
              </div>
              
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-slate-900">Total:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment & Action Buttons */}
            <div className="space-y-3">
              <Select
                label="Payment Method"
                value={paymentMode}
                onChange={(value) => setPaymentMode(value as string)}
                options={[
                  { value: "CASH", label: "Cash" },
                  { value: "UPI", label: "UPI / QR Code" },
                  { value: "CARD", label: "Credit/Debit Card" },
                  { value: "CHEQUE", label: "Cheque" },
                ]}
                className="mb-3"
              />
              
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={clearBill}
                  disabled={billItems.length === 0}
                  className="gap-2"
                >
                  <X size={18} />
                  Clear
                </Button>
                
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setShowBillModal(true)}
                  disabled={billItems.length === 0}
                  className="gap-2 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700"
                >
                  <Calculator size={18} />
                  ₹ {total.toFixed(0)}
                </Button>
              </div>
              
              <Button
                variant="outline"
                size="lg"
                fullWidth
                icon={<Printer size={18} />}
                className="border-blue-300 text-blue-600 hover:bg-blue-50"
              >
                Print Preview
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Confirm Bill Modal */}
      <Modal
        isOpen={showBillModal}
        title="Confirm & Complete Sale"
        onClose={() => setShowBillModal(false)}
        size="lg"
        actions={[
          {
            label: "Cancel",
            onClick: () => setShowBillModal(false),
            variant: "secondary",
          },
          {
            label: loading ? "Processing..." : "Confirm & Print",
            onClick: handleCreateBill,
            variant: "primary",
            icon: loading ? null : <Printer size={18} />,
          },
        ]}
      >
        <div className="space-y-6">
          {/* Bill Summary */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-4 rounded-xl border border-slate-200">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-slate-600">Customer</p>
                <p className="font-semibold">{customerName || "Walk-in Customer"}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Table</p>
                <p className="font-semibold">{tableNumber || "Take Away"}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {billItems.slice(0, 3).map((item) => (
                <div key={item.menuItemId} className="flex justify-between text-sm">
                  <span className="text-slate-700">
                    {item.itemName} × {item.quantity}
                  </span>
                  <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
              {billItems.length > 3 && (
                <div className="text-center text-sm text-slate-500">
                  + {billItems.length - 3} more items
                </div>
              )}
            </div>
            
            <div className="border-t pt-3 mt-3">
              <div className="flex justify-between font-bold">
                <span>Total Amount</span>
                <span className="text-xl text-emerald-600">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-200">
              <div className="flex items-center gap-3">
                {getPaymentIcon(paymentMode)}
                <div>
                  <p className="font-semibold text-emerald-800">
                    {paymentMode === "CASH" ? "Cash Payment" :
                     paymentMode === "UPI" ? "UPI / QR Payment" :
                     paymentMode === "CARD" ? "Card Payment" : "Cheque Payment"}
                  </p>
                  <p className="text-sm text-emerald-600">Selected payment method</p>
                </div>
              </div>
              <Badge variant="success">
                <Check size={14} />
              </Badge>
            </div>
            
            {billNotes && (
              <div className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
                <p className="text-sm font-medium text-blue-800">Special Instructions:</p>
                <p className="text-sm text-blue-600 mt-1">{billNotes}</p>
              </div>
            )}
          </div>

          {loading && (
            <div className="text-center py-4">
              <Loader size="md" text="Processing payment and printing receipt..." />
            </div>
          )}
        </div>
      </Modal>

      {/* Floating Action Button for Mobile Bill Summary */}
      {billItems.length > 0 && (
        <div className="fixed bottom-6 right-6 lg:hidden z-40">
          <button
            onClick={() => setShowBillModal(true)}
            className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-2xl shadow-2xl animate-bounce-subtle"
          >
            <div className="relative">
              <ShoppingCart size={24} />
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {billItems.length}
              </span>
            </div>
            <div>
              <p className="font-bold text-lg">{formatCurrency(total)}</p>
              <p className="text-xs opacity-90">Tap to checkout</p>
            </div>
          </button>
        </div>
      )}
    </AppLayout>
  );
};

export default POSPage;