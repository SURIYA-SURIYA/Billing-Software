import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Menu, 
  LogOut, 
  Settings, 
  Bell, 
  User, 
  Search, 
  ChevronDown,
  Sun,
  Moon,
  HelpCircle,
  Grid,
  Clock,
  Wifi,
  WifiOff,
  Printer,
  Shield,
  Battery,
  BatteryCharging
} from "lucide-react";
import Button from "../common/Button";
import { format } from "date-fns";

interface TopBarProps {
  title?: string;
  onMenuClick?: () => void;
  isSidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ 
  title = "POS Dashboard", 
  onMenuClick,
  onToggleSidebar 
}) => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [batteryLevel, setBatteryLevel] = useState(85);
  const [isCharging, setIsCharging] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate battery and network status
  useEffect(() => {
    const updateStatus = () => {
      setIsOnline(navigator.onLine);
      if ('getBattery' in navigator) {
        (navigator as any).getBattery().then((battery: any) => {
          setBatteryLevel(Math.round(battery.level * 100));
          setIsCharging(battery.charging);
        });
      }
    };
    
    updateStatus();
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const notifications = [
    { id: 1, title: "New Order", message: "Table 5 ordered Chicken Biryani", time: "2 min ago", unread: true, type: "order" },
    { id: 2, title: "Printer Status", message: "Printer is running low on paper", time: "15 min ago", unread: true, type: "warning" },
    { id: 3, title: "Daily Target", message: "75% of daily sales target achieved", time: "1 hour ago", unread: false, type: "success" },
    { id: 4, title: "Inventory Alert", message: "Chicken stock is low", time: "2 hours ago", unread: false, type: "alert" },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <>
      <div className="sticky top-0 z-30">
        {/* Main Top Bar */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg border-b border-slate-700/50">
          <div className="flex items-center justify-between px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5">
            {/* Left Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Menu Button for Mobile */}
              <button
                onClick={onMenuClick}
                className="md:hidden p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 active:scale-95"
              >
                <Menu size={20} />
              </button>

              {/* Desktop Sidebar Toggle */}
              <button
                onClick={onToggleSidebar}
                className="hidden md:flex items-center justify-center p-2 hover:bg-slate-700/50 rounded-lg transition-all duration-200 active:scale-95"
              >
                <Menu size={18} />
              </button>

              {/* Logo/Branding */}
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xs">BP</span>
                </div>
                <div className="hidden lg:block">
                  <h1 className="text-base font-bold tracking-tight">{title}</h1>
                  <p className="text-slate-400 text-xs font-medium mt-0">
                    {format(currentTime, "EEEE, MMM d")}
                  </p>
                </div>
              </div>

              {/* Search Bar - Desktop */}
              <div className="hidden md:flex items-center relative ml-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-9 pr-3 py-1.5 bg-slate-800/50 border border-slate-700 rounded-lg text-xs w-40 lg:w-48 focus:w-56 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Center Section - Mobile Time */}
            <div className="md:hidden flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-xl">
                <Clock size={16} />
                <span className="font-semibold">{format(currentTime, "HH:mm")}</span>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Status Indicators */}
              <div className="hidden sm:flex items-center gap-3">
                {/* Network Status */}
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-xl">
                  {isOnline ? (
                    <>
                      <Wifi size={16} className="text-emerald-400" />
                      <span className="text-xs font-medium text-slate-300">Online</span>
                    </>
                  ) : (
                    <>
                      <WifiOff size={16} className="text-rose-400" />
                      <span className="text-xs font-medium text-slate-300">Offline</span>
                    </>
                  )}
                </div>

                {/* Battery Status */}
                <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 rounded-xl">
                  {isCharging ? (
                    <BatteryCharging size={16} className="text-emerald-400" />
                  ) : (
                    <Battery size={16} className={batteryLevel > 20 ? "text-emerald-400" : "text-amber-400"} />
                  )}
                  <span className="text-xs font-medium text-slate-300">{batteryLevel}%</span>
                </div>
              </div>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2.5 hover:bg-slate-700/50 rounded-xl transition-all duration-200 hidden sm:flex"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Help */}
              <button
                onClick={() => navigate("/help")}
                className="p-2.5 hover:bg-slate-700/50 rounded-xl transition-all duration-200 hidden sm:flex"
              >
                <HelpCircle size={20} />
              </button>

              {/* Apps Menu */}
              <button className="p-2.5 hover:bg-slate-700/50 rounded-xl transition-all duration-200 hidden lg:flex">
                <Grid size={20} />
              </button>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2.5 hover:bg-slate-700/50 rounded-xl transition-all duration-200 relative"
                >
                  <Bell size={20} />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowNotifications(false)}
                    />
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 z-50 animate-slide-down">
                      <div className="p-4 border-b border-slate-700">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-lg">Notifications</h3>
                          <span className="text-sm text-slate-400">{unreadCount} unread</span>
                        </div>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors ${
                              notification.unread ? "bg-slate-800/50" : ""
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                notification.type === "order" ? "bg-emerald-500/20" :
                                notification.type === "warning" ? "bg-amber-500/20" :
                                notification.type === "success" ? "bg-cyan-500/20" :
                                "bg-rose-500/20"
                              }`}>
                                {notification.type === "order" && <Printer size={18} className="text-emerald-400" />}
                                {notification.type === "warning" && <Bell size={18} className="text-amber-400" />}
                                {notification.type === "success" && <Shield size={18} className="text-cyan-400" />}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-semibold text-sm">{notification.title}</h4>
                                  {notification.unread && (
                                    <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                                  )}
                                </div>
                                <p className="text-slate-400 text-sm mt-1">{notification.message}</p>
                                <span className="text-slate-500 text-xs mt-2">{notification.time}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 border-t border-slate-700">
                        <button className="w-full text-center text-cyan-400 text-sm font-medium py-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                          View All Notifications
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* User Profile */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-2 hover:bg-slate-700/50 rounded-xl transition-all duration-200"
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                    <User size={18} />
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-semibold">Admin User</p>
                    <p className="text-slate-400 text-xs">Owner</p>
                  </div>
                  <ChevronDown size={16} className="hidden lg:block" />
                </button>

                {/* User Menu Dropdown */}
                {showUserMenu && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setShowUserMenu(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 z-50 animate-slide-down">
                      <div className="p-4 border-b border-slate-700">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                            <User size={20} />
                          </div>
                          <div>
                            <h3 className="font-bold">Admin User</h3>
                            <p className="text-slate-400 text-sm">admin@briyanipos.com</p>
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        <button className="w-full text-left px-4 py-3 hover:bg-slate-700/50 transition-colors flex items-center gap-3">
                          <User size={18} />
                          <span>My Profile</span>
                        </button>
                        <button 
                          onClick={() => navigate("/settings")}
                          className="w-full text-left px-4 py-3 hover:bg-slate-700/50 transition-colors flex items-center gap-3"
                        >
                          <Settings size={18} />
                          <span>Settings</span>
                        </button>
                        <button className="w-full text-left px-4 py-3 hover:bg-slate-700/50 transition-colors flex items-center gap-3">
                          <Shield size={18} />
                          <span>Security</span>
                        </button>
                      </div>
                      <div className="p-3 border-t border-slate-700">
                        <Button
                          variant="danger"
                          size="sm"
                          fullWidth
                          onClick={handleLogout}
                          icon={<LogOut size={16} />}
                        >
                          Logout
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-12 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700/50">
          <div className="px-4 sm:px-6 py-2">
            <div className="flex items-center justify-between overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate("/pos")}
                  className="whitespace-nowrap"
                >
                  New Order
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate("/orders")}
                  className="whitespace-nowrap"
                >
                  View Orders
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/reports")}
                  className="whitespace-nowrap text-white border-slate-600"
                >
                  Quick Report
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/inventory")}
                  className="whitespace-nowrap text-white border-slate-600 hidden sm:flex"
                >
                  Inventory
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/customers")}
                  className="whitespace-nowrap text-white border-slate-600 hidden sm:flex"
                >
                  Customers
                </Button>
              </div>
              
              <div className="flex items-center gap-3 ml-4">
                <div className="hidden sm:flex items-center gap-2 text-slate-300 text-sm">
                  <span>Sales Today:</span>
                  <span className="font-bold text-emerald-400">₹12,540</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <Clock size={14} />
                  <span>{format(currentTime, "hh:mm a")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for scrollbar hide */}
      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
};

export default TopBar;