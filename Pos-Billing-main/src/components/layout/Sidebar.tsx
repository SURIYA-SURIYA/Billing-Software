import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Menu as MenuIcon,
  BarChart3,
  Printer,
  Settings,
  X,
  ChevronLeft,
  ChevronRight,
  Receipt,
  Users,
  Package,
  Bell,
  HelpCircle,
  LogOut,
} from "lucide-react";
import Badge from "../common/Badge";

interface SidebarProps {
  onClose?: () => void;
  isCollapsed?: boolean;
  toggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  onClose, 
  isCollapsed: externalCollapsed, 
  toggleCollapse: externalToggle 
}) => {
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  
  const isCollapsed = externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;
  const toggleCollapse = externalToggle || (() => setInternalCollapsed(!internalCollapsed));

  const navItems = [
    { 
      path: "/dashboard", 
      icon: LayoutDashboard, 
      label: "Dashboard",
      badge: 3,
      color: "from-blue-500 to-cyan-500"
    },
    { 
      path: "/pos", 
      icon: ShoppingCart, 
      label: "POS Terminal",
      badge: 0,
      color: "from-emerald-500 to-green-500",
      isHighlighted: true
    },
    { 
      path: "/menu", 
      icon: MenuIcon, 
      label: "Menu Items",
      badge: 0,
      color: "from-orange-500 to-amber-500"
    },
    { 
      path: "/orders", 
      icon: Receipt, 
      label: "Orders",
      badge: 12,
      color: "from-violet-500 to-purple-500"
    },
    { 
      path: "/reports", 
      icon: BarChart3, 
      label: "Reports",
      badge: 0,
      color: "from-indigo-500 to-blue-500"
    },
    { 
      path: "/inventory", 
      icon: Package, 
      label: "Inventory",
      badge: 5,
      color: "from-rose-500 to-pink-500"
    },
    { 
      path: "/customers", 
      icon: Users, 
      label: "Customers",
      badge: 0,
      color: "from-cyan-500 to-teal-500"
    },
    { 
      path: "/printer", 
      icon: Printer, 
      label: "Printer",
      badge: 0,
      color: "from-gray-600 to-gray-700"
    },
    { 
      path: "/settings", 
      icon: Settings, 
      label: "Settings",
      badge: 0,
      color: "from-slate-600 to-gray-600"
    },
  ];

  const quickActions = [
    { icon: Bell, label: "Notifications", count: 5 },
    { icon: HelpCircle, label: "Help & Support", count: 0 },
    { icon: LogOut, label: "Logout", count: 0 },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {onClose && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <div className={`
        relative z-50 h-screen flex flex-col
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-20' : 'w-64'}
        bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
        shadow-2xl border-r border-slate-700/50
      `}>
        
        {/* Header with Logo */}
        <div className="p-4 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className={`flex items-center gap-3 transition-all ${isCollapsed ? 'justify-center w-full' : ''}`}>
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <ShoppingCart className="text-white" size={20} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900"></div>
              </div>
              
              {!isCollapsed && (
                <div className="animate-slide-in-right">
                  <h2 className="text-xl font-bold text-white tracking-tight">Briyani POS</h2>
                  <p className="text-slate-400 text-xs font-medium">Premium Billing System</p>
                </div>
              )}
            </div>
            
            {/* Collapse Toggle Button (Desktop) */}
            <button
              onClick={toggleCollapse}
              className={`
                hidden md:flex items-center justify-center
                w-8 h-8 rounded-lg
                bg-slate-800 hover:bg-slate-700
                border border-slate-700
                text-slate-300 hover:text-white
                transition-all duration-200
                ${isCollapsed ? 'absolute -right-3 top-6' : ''}
              `}
            >
              {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>
            
            {/* Close Button (Mobile) */}
            {onClose && (
              <button
                onClick={onClose}
                className="md:hidden p-2 hover:bg-slate-700/50 rounded-lg transition-colors"
              >
                <X className="text-slate-300" size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 scroll-container">
          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive: navIsActive }) => {
                    const bgColor = navIsActive
                      ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50';
                    return `group relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${isCollapsed ? 'justify-center' : ''} ${bgColor} ${item.isHighlighted && !navIsActive ? 'border border-emerald-500/30 hover:border-emerald-500/50' : ''}`;
                  }}
                >
                  {({ isActive: navIsActive }) => (
                    <>
                      {navIsActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
                      )}

                      <div className={`
                        relative flex-shrink-0 w-10 h-10 rounded-lg
                        flex items-center justify-center
                        transition-all duration-200
                        ${navIsActive
                          ? 'bg-white/20'
                          : `bg-gradient-to-br ${item.color} group-hover:scale-110`
                        }
                      `}>
                        <Icon size={20} className={navIsActive ? 'text-white' : 'text-slate-200'} />
                        
                        {item.badge > 0 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {!isCollapsed && (
                        <div className="flex-1 flex items-center justify-between min-w-0">
                          <span className="font-medium text-sm truncate">{item.label}</span>
                          {item.badge > 0 && item.path !== "/pos" && (
                            <Badge variant="danger" size="sm">{item.badge}</Badge>
                          )}
                        </div>
                      )}

                      {isCollapsed && (
                        <div className="absolute left-full ml-3 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                          {item.label}
                          {item.badge > 0 && (
                            <span className="ml-2 px-1.5 py-0.5 bg-rose-500 text-xs rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Quick Stats Section */}
          {!isCollapsed && (
            <div className="mt-8 p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
              <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-3">
                Today's Stats
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-sm">Sales</span>
                  <span className="text-emerald-400 font-bold">₹12,540</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-sm">Orders</span>
                  <span className="text-blue-400 font-bold">48</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-sm">Items</span>
                  <span className="text-amber-400 font-bold">132</span>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Quick Actions */}
        <div className="p-4 border-t border-slate-700/50 space-y-2">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                className={`
                  group flex items-center gap-3 w-full px-3 py-2.5
                  rounded-lg transition-all duration-200
                  ${isCollapsed ? 'justify-center' : ''}
                  text-slate-400 hover:text-white hover:bg-slate-800/50
                `}
              >
                <div className="relative">
                  <Icon size={20} />
                  {action.count > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-xs rounded-full flex items-center justify-center">
                      {action.count}
                    </span>
                  )}
                </div>
                {!isCollapsed && (
                  <span className="text-sm font-medium flex-1 text-left">{action.label}</span>
                )}
                
                {/* Hover Tooltip for Collapsed State */}
                {isCollapsed && action.count > 0 && (
                  <div className="absolute left-full ml-3 px-2 py-1 bg-rose-500 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none">
                    {action.count}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer with User Info */}
        <div className="p-4 border-t border-slate-700/50">
          <div className={`flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">AJ</span>
              </div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900"></div>
            </div>
            
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">Admin User</p>
                <p className="text-slate-400 text-xs truncate">admin@briyanipos.com</p>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <div className="mt-3 pt-3 border-t border-slate-700/50">
              <p className="text-slate-500 text-xs text-center">
                Briyani POS v2.0 • {new Date().getFullYear()}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;