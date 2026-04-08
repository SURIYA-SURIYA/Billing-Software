import React, { useState, useEffect } from "react";
import AppLayout from "../components/layout/AppLayout";
import Card from "../components/common/Card";
import Loader from "../components/common/Loader";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import Table from "../components/common/Table";
import { formatCurrency } from "../utils/numberUtils";
import {
  TrendingUp, 
  TrendingDown, 
  Receipt, 
  Users, 
  Clock,
  DollarSign,
  Package,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Download,
  Calendar,
  Eye,
  Printer,
  MoreVertical,
  ShoppingCart,
  CreditCard,
  Smartphone,
  Wallet,
} from "lucide-react";

interface DailyReport {
  totalSalesAmount: number;
  totalBills: number;
  totalItemsSold: number;
  averageOrderValue: number;
  peakHour: string;
  mostPopularItem: string;
}

interface TopItem {
  id: number;
  itemName: string;
  totalQuantity: number;
  growth: number;
  category: string;
  price: number;
}

interface OrderTrend {
  hour: string;
  orders: number;
  sales: number;
}

interface RecentOrder {
  id: number;
  orderId: string;
  customer: string;
  amount: number;
  status: "pending" | "completed" | "cancelled" | "preparing";
  paymentMethod: "cash" | "card" | "upi" | "wallet";
  items: number;
  time: string;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrder: string;
  loyaltyPoints: number;
}

const DashboardPage: React.FC = () => {
  const [dailyReport, setDailyReport] = useState<DailyReport | null>(null);
  const [topItems, setTopItems] = useState<TopItem[]>([]);
  const [orderTrends, setOrderTrends] = useState<OrderTrend[]>([]);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [topCustomers, setTopCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeFilter, setTimeFilter] = useState("today");
  const [activeMetric, setActiveMetric] = useState("sales");
  const [selectedOrders, setSelectedOrders] = useState<RecentOrder[]>([]);

  useEffect(() => {
    // Simulate API call with mock data
    setTimeout(() => {
      setDailyReport({
        totalSalesAmount: 12540.5,
        totalBills: 48,
        totalItemsSold: 132,
        averageOrderValue: 261.26,
        peakHour: "13:00",
        mostPopularItem: "Chicken Biryani"
      });
      
      setTopItems([
        { id: 1, itemName: "Chicken Biryani", totalQuantity: 25, growth: 15, category: "Biryani", price: 180 },
        { id: 2, itemName: "Mutton Biryani", totalQuantity: 18, growth: 8, category: "Biryani", price: 250 },
        { id: 3, itemName: "Butter Chicken", totalQuantity: 15, growth: -5, category: "Curry", price: 220 },
        { id: 4, itemName: "Tandoori Chicken", totalQuantity: 12, growth: 12, category: "Starter", price: 180 },
        { id: 5, itemName: "Garlic Naan", totalQuantity: 10, growth: 20, category: "Bread", price: 40 },
      ]);
      
      setOrderTrends([
        { hour: "10:00", orders: 3, sales: 780 },
        { hour: "11:00", orders: 5, sales: 1250 },
        { hour: "12:00", orders: 12, sales: 3120 },
        { hour: "13:00", orders: 15, sales: 4250 },
        { hour: "14:00", orders: 8, sales: 1850 },
        { hour: "15:00", orders: 4, sales: 980 },
        { hour: "16:00", orders: 2, sales: 520 },
      ]);
      
      setRecentOrders([
        { id: 1, orderId: "BRY-2025-00100", customer: "Rajesh Kumar", amount: 620.5, status: "completed", paymentMethod: "cash", items: 3, time: "13:45" },
        { id: 2, orderId: "BRY-2025-00101", customer: "Priya Sharma", amount: 450.0, status: "preparing", paymentMethod: "upi", items: 2, time: "13:30" },
        { id: 3, orderId: "BRY-2025-00102", customer: "Amit Patel", amount: 890.75, status: "pending", paymentMethod: "card", items: 5, time: "13:15" },
        { id: 4, orderId: "BRY-2025-00103", customer: "Sneha Reddy", amount: 320.0, status: "completed", paymentMethod: "wallet", items: 2, time: "12:45" },
        { id: 5, orderId: "BRY-2025-00104", customer: "Vikram Singh", amount: 1250.5, status: "completed", paymentMethod: "cash", items: 6, time: "12:30" },
        { id: 6, orderId: "BRY-2025-00105", customer: "Anjali Mehta", amount: 540.0, status: "cancelled", paymentMethod: "upi", items: 3, time: "12:15" },
      ]);
      
      setTopCustomers([
        { id: 1, name: "Rajesh Kumar", email: "rajesh@email.com", phone: "+91 9876543210", totalOrders: 24, totalSpent: 12500, lastOrder: "2 hours ago", loyaltyPoints: 1250 },
        { id: 2, name: "Priya Sharma", email: "priya@email.com", phone: "+91 9876543211", totalOrders: 18, totalSpent: 8900, lastOrder: "1 day ago", loyaltyPoints: 890 },
        { id: 3, name: "Amit Patel", email: "amit@email.com", phone: "+91 9876543212", totalOrders: 12, totalSpent: 6500, lastOrder: "2 days ago", loyaltyPoints: 650 },
        { id: 4, name: "Sneha Reddy", email: "sneha@email.com", phone: "+91 9876543213", totalOrders: 8, totalSpent: 4200, lastOrder: "3 days ago", loyaltyPoints: 420 },
        { id: 5, name: "Vikram Singh", email: "vikram@email.com", phone: "+91 9876543214", totalOrders: 6, totalSpent: 3800, lastOrder: "1 week ago", loyaltyPoints: 380 },
      ]);
      
      setLoading(false);
    }, 1500);
  }, []);

  const metrics = [
    { label: "Sales", value: "sales", icon: DollarSign, color: "from-cyan-500 to-blue-500", amount: dailyReport?.totalSalesAmount || 0 },
    { label: "Orders", value: "orders", icon: Receipt, color: "from-emerald-500 to-green-500", amount: dailyReport?.totalBills || 0 },
    { label: "Items", value: "items", icon: Package, color: "from-amber-500 to-orange-500", amount: dailyReport?.totalItemsSold || 0 },
    { label: "Customers", value: "customers", icon: Users, color: "from-violet-500 to-purple-500", amount: 42 },
  ];

  const quickActions = [
    { label: "New Order", icon: ShoppingCart, color: "bg-gradient-to-r from-emerald-500 to-green-500", path: "/pos" },
    { label: "View Orders", icon: Receipt, color: "bg-gradient-to-r from-blue-500 to-cyan-500", path: "/orders" },
    { label: "Inventory", icon: Package, color: "bg-gradient-to-r from-amber-500 to-orange-500", path: "/inventory" },
    { label: "Reports", icon: BarChart3, color: "bg-gradient-to-r from-violet-500 to-purple-500", path: "/reports" },
  ];

  const getPaymentIcon = (method: string) => {
    switch(method) {
      case "cash": return <Wallet size={14} />;
      case "card": return <CreditCard size={14} />;
      case "upi": return <Smartphone size={14} />;
      case "wallet": return <Wallet size={14} />;
      default: return <CreditCard size={14} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "completed": return "emerald";
      case "preparing": return "blue";
      case "pending": return "amber";
      case "cancelled": return "rose";
      default: return "slate";
    }
  };

  const recentOrdersColumns = [
    { 
      key: "orderId", 
      header: "Order ID", 
      sortable: true,
      render: (value: string) => (
        <span className="font-mono font-bold text-blue-600">{value}</span>
      )
    },
    { 
      key: "customer", 
      header: "Customer", 
      sortable: true,
      width: "200px"
    },
    { 
      key: "amount", 
      header: "Amount", 
      sortable: true,
      align: "right" as const,
      render: (value: number) => (
        <span className="font-bold text-slate-900">{formatCurrency(value)}</span>
      )
    },
    { 
      key: "status", 
      header: "Status", 
      sortable: true,
      render: (value: string) => (
        <Badge 
          variant={getStatusColor(value) as any} 
          size="sm"
          className="capitalize"
        >
          {value}
        </Badge>
      )
    },
    { 
      key: "paymentMethod", 
      header: "Payment", 
      render: (value: string) => (
        <div className="flex items-center gap-2">
          {getPaymentIcon(value)}
          <span className="capitalize">{value}</span>
        </div>
      )
    },
    { 
      key: "items", 
      header: "Items", 
      align: "center" as const,
      render: (value: number) => (
        <Badge variant="secondary" size="sm">
          {value} items
        </Badge>
      )
    },
    { 
      key: "time", 
      header: "Time", 
      sortable: true
    },
  ];

  const topCustomersColumns = [
    { 
      key: "name", 
      header: "Customer", 
      sortable: true,
      render: (value: string, row: Customer) => (
        <div>
          <p className="font-semibold text-slate-900">{value}</p>
          <p className="text-slate-500 text-sm">{row.email}</p>
        </div>
      )
    },
    { 
      key: "totalOrders", 
      header: "Orders", 
      align: "center" as const,
      sortable: true,
      render: (value: number) => (
        <span className="font-bold text-blue-600">{value}</span>
      )
    },
    { 
      key: "totalSpent", 
      header: "Total Spent", 
      align: "right" as const,
      sortable: true,
      render: (value: number) => (
        <span className="font-bold text-slate-900">{formatCurrency(value)}</span>
      )
    },
    { 
      key: "loyaltyPoints", 
      header: "Points", 
      align: "center" as const,
      sortable: true,
      render: (value: number) => (
        <Badge variant="primary" size="sm">
          {value} pts
        </Badge>
      )
    },
    { 
      key: "lastOrder", 
      header: "Last Order", 
      render: (value: string) => (
        <span className="text-slate-600">{value}</span>
      )
    },
  ];

  const handleViewOrder = (order: RecentOrder) => {
    alert(`Viewing order: ${order.orderId}`);
  };

  const handlePrintReceipt = (order: RecentOrder) => {
    alert(`Printing receipt for order: ${order.orderId}`);
  };

  const handleExportOrders = () => {
    alert(`Exporting ${selectedOrders.length} orders...`);
  };

  const handleOrderSelectionChange = (selected: RecentOrder[]) => {
    setSelectedOrders(selected);
  };

  if (loading) {
    return (
      <AppLayout title="Dashboard">
        <div className="flex flex-col items-center justify-center py-20">
          <Loader size="lg" text="Loading dashboard..." />
          <div className="mt-8 text-center max-w-md">
            <p className="text-slate-500">Fetching real-time restaurant analytics...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Dashboard">
      <div className="space-y-4">
        {/* Header with Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Dashboard</h2>
            <p className="text-slate-600 text-sm mt-1">Overview of restaurant performance</p>
          </div>
          
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 xs:gap-2 flex-shrink-0">
            <div className="relative flex-1 xs:flex-none">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="w-full xs:w-auto pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 bg-white text-slate-700 font-medium text-sm"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
            <Button
              variant="outline"
              size="sm"
              icon={<RefreshCw size={18} />}
              onClick={() => window.location.reload()}
              className="whitespace-nowrap"
            >
              Refresh
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Download size={18} />}
              className="whitespace-nowrap"
            >
              Export
            </Button>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const isActive = activeMetric === metric.value;
            const growth = metric.value === "sales" ? 12.5 : 
                          metric.value === "orders" ? 8.2 : 
                          metric.value === "items" ? 15.3 : 5.7;
            
            return (
              <button
                key={metric.value}
                onClick={() => setActiveMetric(metric.value)}
                className={`
                  p-4 rounded-lg border-2 transition-all duration-300 text-left hover:shadow-lg
                  ${isActive 
                    ? `border-transparent bg-gradient-to-r ${metric.color} text-white shadow-lg` 
                    : 'border-slate-200 bg-white hover:border-slate-300'
                  }
                `}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-xs font-medium opacity-90">{metric.label}</p>
                    <p className={`text-2xl font-bold mt-2 ${isActive ? 'text-white' : 'text-slate-900'}`}>
                      {metric.value === "sales" ? formatCurrency(metric.amount as number) : metric.amount}
                    </p>
                  </div>
                  <div className={`p-2 rounded-lg flex-shrink-0 ${isActive ? 'bg-white/20' : 'bg-gradient-to-br from-slate-100 to-slate-200'}`}>
                    <Icon size={20} className={isActive ? 'text-white' : 'text-slate-600'} />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  {growth > 0 ? (
                    <TrendingUp size={14} className={isActive ? 'text-white' : 'text-emerald-500'} />
                  ) : (
                    <TrendingDown size={14} className={isActive ? 'text-white' : 'text-rose-500'} />
                  )}
                  <span className={`text-xs font-semibold ${isActive ? 'text-white/90' : growth > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {growth > 0 ? '+' : ''}{growth}%
                  </span>
                  <span className={`text-xs ${isActive ? 'text-white/70' : 'text-slate-500'}`}>from yesterday</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Charts & Recent Orders */}
          <div className="lg:col-span-2 space-y-4">
            {/* Sales Trend Chart */}
            <Card 
              title="Sales Trend" 
              subtitle="Hourly sales performance"
              headerAction={
                <div className="flex items-center gap-2">
                  <Badge variant="success">Peak: {dailyReport?.peakHour}</Badge>
                </div>
              }
            >
              <div className="h-64 flex items-end justify-between gap-2 pt-6">
                {orderTrends.map((trend, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center group">
                    <div className="text-xs text-slate-500 mb-2">{trend.hour}</div>
                    <div className="relative w-full flex flex-col items-center">
                      <div 
                        className="w-full rounded-t-lg bg-gradient-to-t from-cyan-500 to-blue-500 transition-all duration-300 group-hover:opacity-90 cursor-pointer"
                        style={{ height: `${(trend.orders / 15) * 150}px` }}
                      >
                        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg z-10">
                          <div className="font-bold">{trend.orders} orders</div>
                          <div className="text-emerald-300">{formatCurrency(trend.sales)}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
                  <p className="text-slate-600 text-sm">Avg. Order Value</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {formatCurrency(dailyReport?.averageOrderValue || 0)}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-100">
                  <p className="text-slate-600 text-sm">Order Frequency</p>
                  <p className="text-2xl font-bold text-slate-900">
                    Every 18 min
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-100">
                  <p className="text-slate-600 text-sm">Peak Orders</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {orderTrends.reduce((max, t) => t.orders > max ? t.orders : max, 0)}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border border-violet-100">
                  <p className="text-slate-600 text-sm">Busiest Hour</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {dailyReport?.peakHour}
                  </p>
                </div>
              </div>
            </Card>

            {/* Recent Orders Table */}
            <Card 
              title="Recent Orders"
              subtitle="Latest restaurant orders"
              headerAction={
                <div className="flex items-center gap-2">
                  {selectedOrders.length > 0 && (
                    <>
                      <span className="text-sm text-slate-600">
                        {selectedOrders.length} selected
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<Download size={14} />}
                        onClick={handleExportOrders}
                      >
                        Export
                      </Button>
                    </>
                  )}
                </div>
              }
            >
              <Table
                columns={recentOrdersColumns}
                data={recentOrders}
                selectable
                onSelectionChange={handleOrderSelectionChange}
                searchable
                onSearch={(query) => console.log('Search:', query)}
                pagination={{
                  pageSize: 5,
                  totalItems: recentOrders.length,
                  currentPage: 1,
                  onPageChange: (page) => console.log('Page:', page),
                }}
                actions={(row) => (
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Eye size={14} />}
                      onClick={() => handleViewOrder(row)}
                      className="hover:bg-blue-100 text-blue-600"
                    >
                      View
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={<Printer size={14} />}
                      onClick={() => handlePrintReceipt(row)}
                      className="hover:bg-slate-100 text-slate-600"
                    >
                      Print
                    </Button>
                    <div className="relative group">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<MoreVertical size={14} />}
                        className="hover:bg-slate-100 text-slate-600"
                      >
                        More
                      </Button>
                      <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                        <div className="py-2">
                          <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-100">
                            Mark as Completed
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-100">
                            Send Invoice
                          </button>
                          <button className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50">
                            Cancel Order
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                hoverable
                striped
                className="border-0"
              />
            </Card>
          </div>

          {/* Right Column - Insights */}
          <div className="space-y-6">
            {/* Top Selling Items */}
            <Card title="Top Selling Items" variant="elevated">
              <div className="space-y-4">
                {topItems.map((item, index) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        index === 0 ? 'bg-gradient-to-br from-amber-500 to-orange-500' :
                        index === 1 ? 'bg-gradient-to-br from-amber-400 to-orange-400' :
                        index === 2 ? 'bg-gradient-to-br from-amber-300 to-orange-300' :
                        'bg-gradient-to-br from-slate-200 to-slate-300'
                      }`}>
                        <span className="text-white font-bold">
                          {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{item.itemName}</p>
                        <p className="text-slate-500 text-sm">{item.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">{item.totalQuantity} sold</p>
                      <div className={`flex items-center gap-1 text-sm ${item.growth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {item.growth >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                        <span>{Math.abs(item.growth)}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card title="Quick Actions">
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => window.location.href = action.path}
                      className={`${action.color} text-white p-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95`}
                    >
                      <Icon size={24} />
                      <span className="font-semibold text-sm">{action.label}</span>
                    </button>
                  );
                })}
              </div>
            </Card>

            {/* System Status */}
            <Card title="System Status" variant="glass">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50/50 to-green-50/50 rounded-xl border border-emerald-200/50">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-emerald-100 rounded-lg">
                      <CheckCircle size={16} className="text-emerald-600" />
                    </div>
                    <span className="text-slate-700">POS Terminal</span>
                  </div>
                  <Badge variant="success">Online</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50/50 to-green-50/50 rounded-xl border border-emerald-200/50">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-emerald-100 rounded-lg">
                      <CheckCircle size={16} className="text-emerald-600" />
                    </div>
                    <span className="text-slate-700">Printer</span>
                  </div>
                  <Badge variant="success">Connected</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50/50 to-orange-50/50 rounded-xl border border-amber-200/50">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-amber-100 rounded-lg">
                      <AlertCircle size={16} className="text-amber-600" />
                    </div>
                    <span className="text-slate-700">Inventory Sync</span>
                  </div>
                  <Badge variant="warning">2 mins ago</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-rose-50/50 to-red-50/50 rounded-xl border border-rose-200/50">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-rose-100 rounded-lg">
                      <AlertCircle size={16} className="text-rose-600" />
                    </div>
                    <span className="text-slate-700">Chicken Stock</span>
                  </div>
                  <Badge variant="danger">Low</Badge>
                </div>
              </div>
            </Card>

            {/* Top Customers */}
            <Card 
              title="Top Customers" 
              subtitle="By total spent"
              variant="elevated"
              className="lg:col-span-2"
            >
              <Table
                columns={topCustomersColumns}
                data={topCustomers.slice(0, 3)}
                compact
                showHeader={false}
                hoverable={false}
                striped={false}
                className="border-0"
                rowClassName={() => "border-b border-slate-100 last:border-0"}
                onRowClick={(row) => alert(`View customer: ${row.name}`)}
              />
              <div className="mt-4 pt-4 border-t border-slate-200">
                <Button variant="outline" fullWidth>
                  View All Customers
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Section - Additional Analytics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category Performance */}
          <Card title="Category Performance" variant="glass">
            <div className="space-y-4">
              {[
                { category: "Biryani", sales: 6540, percentage: 52, color: "bg-amber-500" },
                { category: "Curries", sales: 3120, percentage: 25, color: "bg-emerald-500" },
                { category: "Starters", sales: 1560, percentage: 12, color: "bg-rose-500" },
                { category: "Breads", sales: 1320, percentage: 11, color: "bg-blue-500" },
              ].map((cat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-700">{cat.category}</span>
                    <span className="font-bold text-slate-900">{formatCurrency(cat.sales)}</span>
                  </div>
                  <div className="w-full bg-slate-200/50 rounded-full h-2">
                    <div 
                      className={`${cat.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${cat.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Payment Methods */}
          <Card title="Payment Methods" variant="glass">
            <div className="space-y-4">
              {[
                { method: "Cash", percentage: 45, amount: 5643, color: "from-emerald-400 to-green-500" },
                { method: "UPI", percentage: 35, amount: 4389, color: "from-blue-400 to-cyan-500" },
                { method: "Card", percentage: 15, amount: 1881, color: "from-violet-400 to-purple-500" },
                { method: "Wallet", percentage: 5, amount: 627, color: "from-amber-400 to-orange-500" },
              ].map((pay, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/30 rounded-xl border border-white/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${pay.color} flex items-center justify-center`}>
                      <span className="text-white font-bold text-sm">{pay.method.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{pay.method}</p>
                      <p className="text-slate-600 text-sm">{pay.percentage}% of total</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">{formatCurrency(pay.amount)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card title="Quick Stats" variant="glass">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50/50 to-cyan-50/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Clock size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Avg. Service Time</p>
                    <p className="text-lg font-bold text-slate-900">22 min</p>
                  </div>
                </div>
                <Badge variant="success">-5%</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50/50 to-green-50/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <Users size={18} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Active Tables</p>
                    <p className="text-lg font-bold text-slate-900">12/25</p>
                  </div>
                </div>
                <Badge variant="danger">Busy</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50/50 to-orange-50/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <TrendingUp size={18} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Conversion Rate</p>
                    <p className="text-lg font-bold text-slate-900">68%</p>
                  </div>
                </div>
                <Badge variant="success">+8%</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default DashboardPage;