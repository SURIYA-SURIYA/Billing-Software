import React, { useState, useEffect } from "react";
import AppLayout from "../components/layout/AppLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Badge from "../components/common/Badge";
import Table from "../components/common/Table";
import { formatCurrency } from "../utils/numberUtils";
import { formatDate } from "../utils/dateUtils";
import { Download, Filter, TrendingUp, TrendingDown, BarChart3, PieChart, LineChart, FileText, Printer, Eye } from "lucide-react";

interface ReportData {
  id: number;
  date: string;
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
  topItem: string;
  paymentMethods: {
    cash: number;
    card: number;
    upi: number;
  };
}

interface SalesChartData {
  label: string;
  sales: number;
  orders: number;
}

const ReportsPage: React.FC = () => {
  const [reportData, setReportData] = useState<ReportData[]>([]);
  const [chartData, setChartData] = useState<SalesChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState({
    from: new Date(new Date().setDate(new Date().getDate() - 7)).toISOString().split("T")[0],
    to: new Date().toISOString().split("T")[0],
  });
  const [reportType, setReportType] = useState<"daily" | "weekly" | "monthly">("daily");
  const [selectedReport, setSelectedReport] = useState<ReportData | null>(null);

  useEffect(() => {
    // Simulate API call with mock data
    setTimeout(() => {
      const mockData: ReportData[] = [
        {
          id: 1,
          date: "2025-12-01",
          totalSales: 12540.5,
          totalOrders: 48,
          averageOrderValue: 261.26,
          topItem: "Chicken Biryani",
          paymentMethods: { cash: 5643, card: 4389, upi: 2508.5 },
        },
        {
          id: 2,
          date: "2025-12-02",
          totalSales: 14230.75,
          totalOrders: 52,
          averageOrderValue: 273.67,
          topItem: "Mutton Biryani",
          paymentMethods: { cash: 7120, card: 5110, upi: 2000.75 },
        },
        {
          id: 3,
          date: "2025-12-03",
          totalSales: 11890.25,
          totalOrders: 45,
          averageOrderValue: 264.23,
          topItem: "Butter Chicken",
          paymentMethods: { cash: 5945, card: 3567, upi: 2378.25 },
        },
        {
          id: 4,
          date: "2025-12-04",
          totalSales: 15670.0,
          totalOrders: 58,
          averageOrderValue: 270.17,
          topItem: "Chicken Biryani",
          paymentMethods: { cash: 7835, card: 6270, upi: 1565 },
        },
        {
          id: 5,
          date: "2025-12-05",
          totalSales: 13450.5,
          totalOrders: 49,
          averageOrderValue: 274.5,
          topItem: "Tandoori Chicken",
          paymentMethods: { cash: 6725, card: 4035, upi: 2690.5 },
        },
      ];

      const mockChartData: SalesChartData[] = [
        { label: "Mon", sales: 12540, orders: 48 },
        { label: "Tue", sales: 14230, orders: 52 },
        { label: "Wed", sales: 11890, orders: 45 },
        { label: "Thu", sales: 15670, orders: 58 },
        { label: "Fri", sales: 13450, orders: 49 },
        { label: "Sat", sales: 18230, orders: 65 },
        { label: "Sun", sales: 15420, orders: 54 },
      ];

      setReportData(mockData);
      setChartData(mockChartData);
      setSelectedReport(mockData[0]);
      setLoading(false);
    }, 1500);
  }, []);

  const columns = [
    {
      key: "date",
      header: "Date",
      sortable: true,
      render: (value: string) => formatDate(value),
    },
    {
      key: "totalSales",
      header: "Total Sales",
      sortable: true,
      align: "right" as const,
      render: (value: number) => (
        <span className="font-bold text-slate-900">{formatCurrency(value)}</span>
      ),
    },
    {
      key: "totalOrders",
      header: "Total Orders",
      sortable: true,
      align: "center" as const,
      render: (value: number) => (
        <Badge variant="primary">{value}</Badge>
      ),
    },
    {
      key: "averageOrderValue",
      header: "Avg. Order",
      sortable: true,
      align: "right" as const,
      render: (value: number) => formatCurrency(value),
    },
    {
      key: "topItem",
      header: "Top Item",
      render: (value: string) => (
        <span className="font-medium text-slate-700">{value}</span>
      ),
    },
  ];

  const totalSales = reportData.reduce((sum, report) => sum + report.totalSales, 0);
  const totalOrders = reportData.reduce((sum, report) => sum + report.totalOrders, 0);
  const avgOrderValue = totalSales / totalOrders || 0;

  if (loading) {
    return (
      <AppLayout title="Reports">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
          <p className="text-slate-600 font-medium">Loading reports...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Reports & Analytics">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-2xl font-bold text-slate-900">Reports</h2>
            <p className="text-slate-600 text-sm mt-1">Sales and performance analytics</p>
          </div>
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              icon={<Printer size={16} />}
            >
              Print
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Download size={16} />}
            >
              Export
            </Button>
          </div>
        </div>

        {/* Report Type Selector */}
        <Card variant="elevated">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {["daily", "weekly", "monthly", "custom"].map((type) => (
              <button
                key={type}
                onClick={() => setReportType(type as any)}
                className={`
                  px-5 py-3 rounded-xl font-semibold whitespace-nowrap
                  transition-colors capitalize
                  ${reportType === type
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }
                `}
              >
                {type} Reports
              </button>
            ))}
          </div>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Sales</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">
                  {formatCurrency(totalSales)}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={14} className="text-emerald-500" />
                  <span className="text-emerald-600 text-sm font-medium">+12.5%</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center">
                <BarChart3 size={24} className="text-blue-600" />
              </div>
            </div>
          </Card>

          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Orders</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">
                  {totalOrders}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={14} className="text-emerald-500" />
                  <span className="text-emerald-600 text-sm font-medium">+8.2%</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl flex items-center justify-center">
                <FileText size={24} className="text-emerald-600" />
              </div>
            </div>
          </Card>

          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Avg. Order Value</p>
                <p className="text-2xl font-bold text-slate-900 mt-2">
                  {formatCurrency(avgOrderValue)}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown size={14} className="text-rose-500" />
                  <span className="text-rose-600 text-sm font-medium">-2.3%</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center">
                <PieChart size={24} className="text-amber-600" />
              </div>
            </div>
          </Card>

          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Top Selling Item</p>
                <p className="text-xl font-bold text-slate-900 mt-2 truncate">
                  {reportData[0]?.topItem}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={14} className="text-emerald-500" />
                  <span className="text-emerald-600 text-sm font-medium">Most Popular</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-gradient-to-br from-violet-100 to-purple-100 rounded-xl flex items-center justify-center">
                <LineChart size={24} className="text-violet-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Charts & Filters */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <Card title="Filter Reports" variant="elevated">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="From Date"
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                />
                <Input
                  label="To Date"
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                />
                <div className="flex items-end">
                  <Button
                    variant="primary"
                    icon={<Filter size={18} />}
                    fullWidth
                  >
                    Apply Filter
                  </Button>
                </div>
              </div>
            </Card>

            {/* Sales Chart */}
            <Card 
              title="Sales Trend" 
              subtitle="Last 7 days performance"
              variant="elevated"
            >
              <div className="h-64 flex items-end justify-between gap-2 pt-6">
                {chartData.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center group">
                    <div className="text-xs text-slate-500 mb-2">{data.label}</div>
                    <div className="relative w-full">
                      <div 
                        className="w-full rounded-t-lg bg-gradient-to-t from-cyan-500 to-blue-500 transition-all duration-300 group-hover:opacity-90 cursor-pointer"
                        style={{ height: `${(data.sales / 20000) * 150}px` }}
                      >
                        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          Sales: {formatCurrency(data.sales)}
                          <br />
                          Orders: {data.orders}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Reports Table */}
            <Card 
              title="Detailed Reports" 
              variant="elevated"
              headerAction={
                <Select
                  value={reportType}
                  onChange={(value) => setReportType(value as "daily" | "weekly" | "monthly")}
                  options={[
                    { value: "daily", label: "Daily" },
                    { value: "weekly", label: "Weekly" },
                    { value: "monthly", label: "Monthly" },
                  ]}
                  selectSize="sm"
                />
              }
            >
              <Table
                columns={columns}
                data={reportData}
                searchable
                selectable
                pagination={{
                  pageSize: 5,
                  totalItems: reportData.length,
                  currentPage: 1,
                  onPageChange: () => {},
                }}
                actions={(row) => (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Eye size={16} />}
                    onClick={() => setSelectedReport(row)}
                    className="hover:bg-blue-100 text-blue-600"
                  >
                    View
                  </Button>
                )}
                hoverable
                striped
              />
            </Card>
          </div>

          {/* Right Column - Details & Insights */}
          <div className="space-y-6">
            {/* Selected Report Details */}
            {selectedReport && (
              <Card title="Report Details" variant="elevated">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Date:</span>
                    <span className="font-semibold">{formatDate(selectedReport.date)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Total Sales:</span>
                    <span className="font-bold text-slate-900">{formatCurrency(selectedReport.totalSales)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Total Orders:</span>
                    <span className="font-bold text-slate-900">{selectedReport.totalOrders}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Average Order:</span>
                    <span className="font-bold text-slate-900">{formatCurrency(selectedReport.averageOrderValue)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Top Item:</span>
                    <Badge variant="primary">{selectedReport.topItem}</Badge>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-200">
                    <p className="font-semibold text-slate-700 mb-3">Payment Methods</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Cash:</span>
                        <span className="font-medium">{formatCurrency(selectedReport.paymentMethods.cash)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">Card:</span>
                        <span className="font-medium">{formatCurrency(selectedReport.paymentMethods.card)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-600">UPI:</span>
                        <span className="font-medium">{formatCurrency(selectedReport.paymentMethods.upi)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" fullWidth icon={<Download size={18} />}>
                    Download This Report
                  </Button>
                </div>
              </Card>
            )}

            {/* Quick Reports */}
            <Card title="Quick Reports" variant="glass">
              <div className="space-y-3">
                {[
                  { label: "Today's Sales", icon: <BarChart3 size={18} />, color: "bg-blue-500" },
                  { label: "Weekly Summary", icon: <FileText size={18} />, color: "bg-emerald-500" },
                  { label: "Top Items", icon: <PieChart size={18} />, color: "bg-amber-500" },
                  { label: "Customer Analysis", icon: <LineChart size={18} />, color: "bg-violet-500" },
                ].map((report, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/50 hover:bg-white transition-colors"
                  >
                    <div className={`w-10 h-10 ${report.color} rounded-lg flex items-center justify-center`}>
                      <div className="text-white">{report.icon}</div>
                    </div>
                    <span className="font-medium text-slate-700">{report.label}</span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Export Options */}
            <Card title="Export Options" variant="elevated">
              <div className="space-y-3">
                <Button variant="outline" fullWidth icon={<Download size={18} />}>
                  Export as CSV
                </Button>
                <Button variant="outline" fullWidth icon={<FileText size={18} />}>
                  Export as PDF
                </Button>
                <Button variant="outline" fullWidth icon={<Printer size={18} />}>
                  Print Report
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default ReportsPage;