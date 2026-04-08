import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { useLocation } from "react-router-dom";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children, title }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  // Check if mobile on mount and on resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    // Auto-collapse sidebar on mobile
    if (window.innerWidth < 768) {
      setIsSidebarCollapsed(true);
    }
    
    // Close mobile sidebar when route changes
    setIsMobileSidebarOpen(false);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, [location.pathname]);

  // Handle sidebar collapse toggle
  const handleSidebarToggle = () => {
    if (isMobile) {
      setIsMobileSidebarOpen(!isMobileSidebarOpen);
    } else {
      setIsSidebarCollapsed(!isSidebarCollapsed);
    }
  };

  // Close mobile sidebar
  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 overflow-hidden">
      {/* Main Layout Container */}
      <div className="flex h-screen relative">
        {/* Desktop Sidebar */}
        <div className={`
          hidden md:block fixed inset-y-0 left-0 z-30
          transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? 'w-20' : 'w-64'}
          transform ${isMobileSidebarOpen ? 'translate-x-0' : ''}
        `}>
          <Sidebar 
            isCollapsed={isSidebarCollapsed} 
            toggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          />
        </div>

        {/* Mobile Sidebar Overlay */}
        {isMobileSidebarOpen && (
          <div className="md:hidden">
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 transition-opacity"
              onClick={closeMobileSidebar}
            />
            <div className="fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 overflow-y-auto">
              <Sidebar onClose={closeMobileSidebar} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className={`
          flex-1 flex flex-col
          transition-all duration-300 ease-in-out
          ${isMobile ? 'ml-0' : isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'}
        `}>
          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20">
            <TopBar 
              title={title} 
              onMenuClick={handleSidebarToggle}
              isSidebarCollapsed={isSidebarCollapsed}
              onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
          </div>

          {/* Main Content with Animated Background */}
          <main className="flex-1 overflow-hidden relative">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
              <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow delay-1000"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-violet-500/5 to-purple-500/5 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow delay-500"></div>
            </div>

            {/* Scrollable Content Container */}
            <div className="relative z-10 h-full overflow-y-auto scroll-container">
              {/* Dynamic Padding based on sidebar state */}
              <div className={`
                px-3 sm:px-4 lg:px-5 py-2 sm:py-3 lg:py-4
                transition-all duration-300 ease-in-out
                ${isMobile ? '' : isSidebarCollapsed ? 'md:max-w-[calc(100vw-5rem)]' : 'md:max-w-[calc(100vw-16rem)]'}
                mx-auto h-full
              `}>
                {/* Page Header - Compact Breadcrumb Style */}
                <div className="mb-2 sm:mb-3 lg:mb-4 animate-slide-down">
                  {title && (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-slate-500 text-xs sm:text-sm font-medium">Dashboard</span>
                        <span className="text-slate-400 text-xs">/</span>
                        <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-cyan-900 bg-clip-text text-transparent">
                          {title}
                        </h1>
                      </div>
                      
                      {/* Status Badge */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="px-2 py-1 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-medium rounded-full shadow-lg whitespace-nowrap">
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                            Live
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Container with Glass Effect */}
                <div className={`
                  bg-white/90 backdrop-blur-sm
                  rounded-xl shadow-lg
                  border border-white/20
                  animate-fade-in
                  ${!title ? 'mt-0' : 'mt-2'}
                `}>
                  <div className="p-3 sm:p-4 lg:p-5">
                    {children}
                  </div>
                </div>

                {/* Quick Stats Bar - Hidden */}
                {false && !isMobile && (
                  <div className="mt-2 lg:mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 animate-slide-in-right">
                    <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-6 rounded-2xl border border-cyan-500/20 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-slate-600 text-sm font-medium">Current Session</p>
                          <p className="text-2xl font-bold text-slate-900 mt-2">₹8,450</p>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-lg font-bold">₹</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 p-6 rounded-2xl border border-emerald-500/20 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-slate-600 text-sm font-medium">Active Tables</p>
                          <p className="text-2xl font-bold text-slate-900 mt-2">12/25</p>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-lg font-bold">T</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-6 rounded-2xl border border-amber-500/20 hover:shadow-lg transition-shadow">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-slate-600 text-sm font-medium">Avg. Order Time</p>
                          <p className="text-2xl font-bold text-slate-900 mt-2">18 min</p>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-lg font-bold">⏱</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </main>

          {/* Enhanced Footer */}
          <footer className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-2 px-3 sm:px-4 lg:px-5 border-t border-slate-700/50">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-xs">BP</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold leading-tight">Briyani POS</p>
                  </div>
                </div>
                
                <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-700 text-xs">
                  <span className="text-slate-300">Restaurant: Briyani Paradise</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-end gap-2 sm:gap-3">
                <div className="hidden sm:flex items-center gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-emerald-400 font-medium">Online</span>
                  </div>
                </div>
                
                <div className="text-slate-400 text-xs whitespace-nowrap">
                  © {new Date().getFullYear()} Briyani POS
                </div>
              </div>
            </div>
            
            {/* Mobile Footer Info - Hidden */}
            {false && <div className="md:hidden mt-1 pt-1 border-t border-slate-700/50"></div>}
          </footer>
        </div>
      </div>

      {/* Floating Action Button for Mobile */}
      {isMobile && !isMobileSidebarOpen && (
        <button
          onClick={handleSidebarToggle}
          className="fixed bottom-8 right-6 z-40 w-16 h-16 bg-gradient-to-br from-cyan-600 to-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce-subtle hover:shadow-3xl hover:scale-105 transition-all duration-300"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.7;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .scroll-container {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 134, 255, 0.3) transparent;
        }
        .scroll-container::-webkit-scrollbar {
          width: 6px;
        }
        .scroll-container::-webkit-scrollbar-track {
          background: transparent;
        }
        .scroll-container::-webkit-scrollbar-thumb {
          background-color: rgba(0, 134, 255, 0.3);
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
};

export default AppLayout;