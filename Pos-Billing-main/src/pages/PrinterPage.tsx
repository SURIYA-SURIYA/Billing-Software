import React, { useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Badge from "../components/common/Badge";
import Modal from "../components/common/Modal";
import { mockPrinterSetting } from "../utils/mockData";
import { Printer, CheckCircle, AlertCircle, Wifi, Bluetooth, RefreshCw, Settings, QrCode, Download } from "lucide-react";

interface TestReceipt {
  restaurant: string;
  address: string;
  phone: string;
  orderId: string;
  date: string;
  items: Array<{ name: string; qty: number; price: number }>;
  subtotal: number;
  tax: number;
  total: number;
}

const PrinterPage: React.FC = () => {
  const [printer, setPrinter] = useState(mockPrinterSetting);
  const [testResult, setTestResult] = useState<{
    status: "idle" | "testing" | "success" | "error";
    message: string;
  }>({
    status: "idle",
    message: "",
  });
  const [showTestModal, setShowTestModal] = useState(false);
  const [connectionType, setConnectionType] = useState<"bluetooth" | "wifi" | "usb">("bluetooth");

  const testReceipt: TestReceipt = {
    restaurant: "Briyani Paradise",
    address: "No.10, Anna Nagar, Chennai - 600040",
    phone: "+91 98765 43210",
    orderId: "BRY-TEST-001",
    date: new Date().toLocaleString(),
    items: [
      { name: "Chicken Biryani", qty: 2, price: 360 },
      { name: "Mutton Biryani", qty: 1, price: 250 },
      { name: "Garlic Naan", qty: 2, price: 80 },
    ],
    subtotal: 690,
    tax: 34.5,
    total: 724.5,
  };

  const handleTestPrinter = async () => {
    setTestResult({ status: "testing", message: "Connecting to printer..." });
    
    // Simulate connection test
    setTimeout(() => {
      const isSuccess = Math.random() > 0.2; // 80% success rate
      if (isSuccess) {
        setTestResult({
          status: "success",
          message: "✓ Test print successful! Printer is ready.",
        });
        setShowTestModal(true);
      } else {
        setTestResult({
          status: "error",
          message: "✗ Failed to connect to printer. Check connection and try again.",
        });
      }
    }, 2000);
  };

  const handleSavePrinter = () => {
    alert("Printer settings saved successfully!");
  };

  const handlePrintTest = () => {
    alert("Test receipt sent to printer!");
    setShowTestModal(false);
  };

  return (
    <AppLayout title="Printer Settings">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Printer Settings</h2>
            <p className="text-slate-600">Configure and test your receipt printer</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={<RefreshCw size={18} />}
              onClick={() => window.location.reload()}
            >
              Refresh
            </Button>
            <Button
              variant="primary"
              icon={<Printer size={18} />}
              onClick={handleTestPrinter}
              loading={testResult.status === "testing"}
            >
              Test Printer
            </Button>
          </div>
        </div>

        {/* Connection Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Bluetooth size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Connection Type</p>
                  <p className="font-semibold text-slate-900">Bluetooth</p>
                </div>
              </div>
              <Badge variant="success">Connected</Badge>
            </div>
          </Card>

          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Printer size={20} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Printer Status</p>
                  <p className="font-semibold text-slate-900">Online</p>
                </div>
              </div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
          </Card>

          <Card variant="glass" className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Settings size={20} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Last Test</p>
                  <p className="font-semibold text-slate-900">2 hours ago</p>
                </div>
              </div>
              <Badge variant="success">Passed</Badge>
            </div>
          </Card>
        </div>

        {/* Printer Configuration */}
        <Card title="Printer Configuration" variant="elevated">
          <div className="space-y-6">
            {/* Connection Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Connection Type
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { type: "bluetooth", label: "Bluetooth", icon: <Bluetooth size={20} /> },
                  { type: "wifi", label: "Wi-Fi", icon: <Wifi size={20} /> },
                  { type: "usb", label: "USB", icon: <QrCode size={20} /> },
                ].map((conn) => (
                  <button
                    key={conn.type}
                    onClick={() => setConnectionType(conn.type as any)}
                    className={`
                      flex flex-col items-center justify-center p-4 rounded-xl border-2
                      transition-all duration-200
                      ${connectionType === conn.type
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white hover:border-slate-300"
                      }
                    `}
                  >
                    <div className="mb-2">{conn.icon}</div>
                    <span className="font-medium">{conn.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Printer Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Printer Name"
                value={printer.name}
                onChange={(e) => setPrinter({ ...printer, name: e.target.value })}
                placeholder="e.g., Kitchen Printer"
              />
              {connectionType === "bluetooth" && (
                <Input
                  label="Bluetooth MAC Address"
                  value={printer.bluetoothMac}
                  onChange={(e) => setPrinter({ ...printer, bluetoothMac: e.target.value })}
                  placeholder="00:11:22:33:44:55"
                />
              )}
              {connectionType === "wifi" && (
                <Input
                  label="Wi-Fi IP Address"
                  placeholder="192.168.1.100"
                />
              )}
            </div>

            {/* Test Result */}
            {testResult.message && (
              <div className={`
                p-4 rounded-xl border-2 flex items-start gap-3
                ${testResult.status === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : testResult.status === "error"
                  ? "bg-rose-50 border-rose-200 text-rose-800"
                  : "bg-blue-50 border-blue-200 text-blue-800"
                }
              `}>
                {testResult.status === "success" ? (
                  <CheckCircle size={24} className="flex-shrink-0" />
                ) : testResult.status === "error" ? (
                  <AlertCircle size={24} className="flex-shrink-0" />
                ) : (
                  <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                )}
                <div>
                  <p className="font-semibold">{testResult.message}</p>
                  {testResult.status === "error" && (
                    <p className="text-sm mt-1 opacity-90">
                      Please check if the printer is turned on and in range.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setPrinter(mockPrinterSetting)}
                className="flex-1"
              >
                Reset
              </Button>
              <Button
                variant="primary"
                onClick={handleSavePrinter}
                className="flex-1"
              >
                Save Settings
              </Button>
            </div>
          </div>
        </Card>

        {/* Receipt Template Preview */}
        <Card title="Receipt Template Preview" variant="elevated">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-slate-600">Preview how receipts will look when printed</p>
              <Button
                variant="outline"
                size="sm"
                icon={<Download size={16} />}
              >
                Download Template
              </Button>
            </div>
            
            <div className="bg-white border-2 border-slate-300 p-6 font-mono text-sm max-w-md mx-auto rounded-lg">
              <div className="text-center space-y-2">
                <p className="font-bold text-lg">BRIYANI PARADISE</p>
                <p className="text-xs">No.10, Anna Nagar, Chennai - 600040</p>
                <p className="text-xs">+91 98765 43210</p>
                <div className="border-t border-dashed my-2"></div>
                
                <p className="font-bold">ORDER # {testReceipt.orderId}</p>
                <p className="text-xs">{testReceipt.date}</p>
                <div className="border-t border-dashed my-2"></div>
                
                {testReceipt.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span>{item.name} x{item.qty}</span>
                    <span>₹{item.price}</span>
                  </div>
                ))}
                
                <div className="border-t border-dashed my-2"></div>
                <div className="flex justify-between text-xs">
                  <span>Subtotal</span>
                  <span>₹{testReceipt.subtotal}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Tax (5%)</span>
                  <span>₹{testReceipt.tax}</span>
                </div>
                <div className="flex justify-between font-bold">
                  <span>TOTAL</span>
                  <span>₹{testReceipt.total}</span>
                </div>
                
                <div className="border-t border-dashed my-2"></div>
                <p className="text-xs">Thank you for dining with us!</p>
                <p className="text-xs">Visit Again Soon!</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Test Print Modal */}
      <Modal
        isOpen={showTestModal}
        onClose={() => setShowTestModal(false)}
        title="Test Print Successful"
        type="success"
        actions={[
          {
            label: "Close",
            onClick: () => setShowTestModal(false),
            variant: "outline",
          },
          {
            label: "Print Another",
            onClick: handlePrintTest,
            variant: "primary",
            icon: <Printer size={18} />,
          },
        ]}
      >
        <div className="space-y-4">
          <p className="text-slate-700">
            The test receipt was successfully sent to the printer. Please check if it printed correctly.
          </p>
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-emerald-600" size={24} />
              <div>
                <p className="font-semibold text-emerald-800">Printer is working correctly!</p>
                <p className="text-emerald-700 text-sm">All printer functions are operational.</p>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
};

export default PrinterPage;