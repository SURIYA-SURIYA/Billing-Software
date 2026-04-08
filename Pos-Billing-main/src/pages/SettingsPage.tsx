import React, { useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Badge from "../components/common/Badge";
import Modal from "../components/common/Modal";
import { mockPrinterSetting, mockShop } from "../utils/mockData";
import { Printer, CheckCircle, Store, Shield, Bell, CreditCard, Users, Globe, Database, Cloud, Lock, Eye, EyeOff } from "lucide-react";

const SettingsPage: React.FC = () => {
  const [shop, setShop] = useState(mockShop);
  const [printer, setPrinter] = useState(mockPrinterSetting);
  const [activeTab, setActiveTab] = useState<"shop" | "printer" | "security" | "notifications" | "billing">("shop");
  const [showBackupModal, setShowBackupModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const tabs = [
    { id: "shop", label: "Shop Settings", icon: <Store size={18} /> },
    { id: "printer", label: "Printer", icon: <Printer size={18} /> },
    { id: "security", label: "Security", icon: <Shield size={18} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={18} /> },
    { id: "billing", label: "Billing", icon: <CreditCard size={18} /> },
  ];

  const handleSaveSettings = () => {
    alert("Settings saved successfully!");
  };

  const handleTestPrinter = () => {
    alert("Printer test initiated!");
  };

  const handleBackup = () => {
    setShowBackupModal(true);
  };

  const handlePasswordChange = () => {
    alert("Password changed successfully!");
    setShowPasswordModal(false);
    setPassword("");
  };

  return (
    <AppLayout title="Settings">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-2xl font-bold text-slate-900">Settings</h2>
            <p className="text-slate-600 text-sm mt-1">Configure your POS system</p>
          </div>
          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.reload()}
            >
              Discard
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSaveSettings}
              icon={<CheckCircle size={14} />}
            >
              Save
            </Button>
          </div>
        </div>

        {/* Settings Tabs */}
        <Card variant="elevated" className="p-2">
          <div className="flex overflow-x-auto gap-1 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg font-semibold whitespace-nowrap text-sm
                  transition-colors flex-shrink-0
                  ${activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                    : "text-slate-700 hover:bg-slate-100"
                  }
                `}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Settings Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Settings Panel */}
          <div className="lg:col-span-2 space-y-3">
            {/* Shop Settings */}
            {activeTab === "shop" && (
              <Card title="Shop Information" variant="elevated">
                <div className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Shop Name"
                      value={shop.name}
                      onChange={(e) => setShop({ ...shop, name: e.target.value })}
                      placeholder="Enter shop name"
                      required
                    />
                    <Input
                      label="Phone Number"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  
                  <Input
                    label="Address"
                    value={shop.addressLine}
                    onChange={(e) => setShop({ ...shop, addressLine: e.target.value })}
                    placeholder="Enter complete address"
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="GST Number"
                      placeholder="27AAAAA0000A1Z5"
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="contact@restaurant.com"
                    />
                  </div>
                  
                  <Input
                    label="Receipt Footer Text"
                    value={shop.footerText}
                    onChange={(e) => setShop({ ...shop, footerText: e.target.value })}
                    placeholder="Thank you for dining with us!"
                  />
                </div>
              </Card>
            )}

            {/* Printer Settings */}
            {activeTab === "printer" && (
              <Card title="Printer Configuration" variant="elevated">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      label="Printer Name"
                      value={printer.name}
                      onChange={(e) => setPrinter({ ...printer, name: e.target.value })}
                      placeholder="Kitchen Printer"
                    />
                    <Input
                      label="Bluetooth MAC Address"
                      value={printer.bluetoothMac}
                      onChange={(e) => setPrinter({ ...printer, bluetoothMac: e.target.value })}
                      placeholder="00:11:22:33:44:55"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Select
                      label="Paper Size"
                      options={[
                        { value: "58mm", label: "58mm (Thermal)" },
                        { value: "80mm", label: "80mm (Standard)" },
                      ]}
                      value="80mm"
                    />
                    <Select
                      label="Print Copies"
                      options={[
                        { value: "1", label: "1 Copy" },
                        { value: "2", label: "2 Copies" },
                        { value: "3", label: "3 Copies" },
                      ]}
                      value="1"
                    />
                  </div>
                  
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-blue-900 text-sm">Printer Status</p>
                        <p className="text-blue-700 text-xs">Last tested: 2 hours ago</p>
                      </div>
                      <Badge variant="success">Connected</Badge>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={handleTestPrinter}>
                      Test Printer
                    </Button>
                    <Button variant="primary" size="sm" className="flex-1">
                      Save Printer Settings
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <Card title="Security Settings" variant="elevated">
                <div className="space-y-6">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-100 rounded-lg">
                          <Shield size={20} className="text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">Security Status</p>
                          <p className="text-slate-600 text-sm">All security features are active</p>
                        </div>
                      </div>
                      <Badge variant="success">Secure</Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">Two-Factor Authentication</p>
                        <p className="text-slate-600 text-sm">Add an extra layer of security</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">Session Timeout</p>
                        <p className="text-slate-600 text-sm">Auto-logout after inactivity</p>
                      </div>
                      <Select
                        options={[
                          { value: "5", label: "5 minutes" },
                          { value: "15", label: "15 minutes" },
                          { value: "30", label: "30 minutes" },
                          { value: "60", label: "1 hour" },
                        ]}
                        value="15"
                        selectSize="sm"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">Change Password</p>
                        <p className="text-slate-600 text-sm">Update your login password</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowPasswordModal(true)}
                      >
                        Change Password
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Notifications */}
            {activeTab === "notifications" && (
              <Card title="Notification Settings" variant="elevated">
                <div className="space-y-4">
                  {[
                    { label: "New Orders", description: "Get notified when new orders arrive", enabled: true },
                    { label: "Low Stock Alerts", description: "Receive alerts for low inventory", enabled: true },
                    { label: "Printer Issues", description: "Get notified about printer problems", enabled: true },
                    { label: "Daily Reports", description: "Receive daily sales reports", enabled: false },
                    { label: "System Updates", description: "Notifications about system updates", enabled: true },
                  ].map((notif, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">{notif.label}</p>
                        <p className="text-slate-600 text-sm">{notif.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="sr-only peer" 
                          defaultChecked={notif.enabled} 
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Billing Settings */}
            {activeTab === "billing" && (
              <Card title="Billing & Tax Settings" variant="elevated">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      label="Tax Rate (%)"
                      type="number"
                      defaultValue="5"
                      placeholder="5"
                      min="0"
                      max="100"
                    />
                    <Input
                      label="Service Charge (%)"
                      type="number"
                      defaultValue="0"
                      placeholder="0"
                      min="0"
                      max="100"
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <p className="font-semibold text-slate-900">Payment Methods</p>
                    {[
                      { method: "Cash", enabled: true },
                      { method: "Credit/Debit Card", enabled: true },
                      { method: "UPI/QR Code", enabled: true },
                      { method: "Wallet", enabled: false },
                      { method: "Cheque", enabled: false },
                    ].map((payment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="font-medium text-slate-700">{payment.method}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="sr-only peer" 
                            defaultChecked={payment.enabled} 
                          />
                          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* System Info */}
            <Card title="System Information" variant="glass">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Version</span>
                  <span className="font-semibold">2.0.0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Database</span>
                  <Badge variant="success">Online</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Last Backup</span>
                  <span className="font-semibold">2 hours ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Storage Used</span>
                  <span className="font-semibold">245 MB / 1 GB</span>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card title="Quick Actions" variant="glass">
              <div className="space-y-3">
                <Button
                  variant="outline"
                  fullWidth
                  icon={<Database size={18} />}
                  onClick={handleBackup}
                >
                  Backup Data
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  icon={<Cloud size={18} />}
                >
                  Sync to Cloud
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  icon={<Users size={18} />}
                >
                  User Management
                </Button>
                <Button
                  variant="outline"
                  fullWidth
                  icon={<Globe size={18} />}
                >
                  Language Settings
                </Button>
              </div>
            </Card>

            {/* Support */}
            <Card title="Support & Help" variant="elevated">
              <div className="space-y-3">
                <p className="text-slate-600 text-sm">
                  Need help with your settings? Contact our support team.
                </p>
                <Button variant="primary" fullWidth>
                  Contact Support
                </Button>
                <Button variant="outline" fullWidth>
                  View Documentation
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Backup Modal */}
      <Modal
        isOpen={showBackupModal}
        onClose={() => setShowBackupModal(false)}
        title="Backup Data"
        size="sm"
        actions={[
          {
            label: "Cancel",
            onClick: () => setShowBackupModal(false),
            variant: "outline",
          },
          {
            label: "Start Backup",
            onClick: () => {
              alert("Backup started!");
              setShowBackupModal(false);
            },
            variant: "primary",
            icon: <Database size={18} />,
          },
        ]}
      >
        <div className="space-y-4">
          <p className="text-slate-700">
            This will create a backup of all your data including orders, menu items, and settings.
          </p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <div className="flex items-center gap-3">
              <Database size={24} className="text-blue-600" />
              <div>
                <p className="font-semibold text-blue-900">Backup Size: ~250 MB</p>
                <p className="text-blue-700 text-sm">Includes all system data</p>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Password Change Modal */}
      <Modal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        title="Change Password"
        size="sm"
        actions={[
          {
            label: "Cancel",
            onClick: () => setShowPasswordModal(false),
            variant: "outline",
          },
          {
            label: "Change Password",
            onClick: handlePasswordChange,
            variant: "primary",
            icon: <Lock size={18} />,
          },
        ]}
      >
        <div className="space-y-4">
          <Input
            label="Current Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter current password"
          />
          <div className="relative">
            <Input
              label="New Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-8 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <Input
            label="Confirm New Password"
            type={showPassword ? "text" : "password"}
            placeholder="Confirm new password"
          />
        </div>
      </Modal>
    </AppLayout>
  );
};

export default SettingsPage;