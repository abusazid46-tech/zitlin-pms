import React from 'react';
import {
  BedDouble,
  UtensilsCrossed,
  Sparkles,
  Users,
  Compass,
  QrCode,
  LayoutGrid,
  BarChart3,
  Moon,
  History,
  Settings,
  RefreshCw,
  Globe,
  SlidersHorizontal,
} from 'lucide-react';

export type NavTab = 'bookings' | 'operations' | 'housekeeping' | 'reports';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'bookings' as NavTab, label: 'Bookings Timeline', icon: BedDouble },
    { id: 'operations' as NavTab, label: 'Daily Operations', icon: LayoutGrid },
    { id: 'housekeeping' as NavTab, label: 'Room Status / Housekeeping', icon: Sparkles },
    { id: 'reports' as NavTab, label: 'Reports & Revenue', icon: BarChart3 },
  ];

  const secondaryItems = [
    { label: 'Restaurant POS', icon: UtensilsCrossed },
    { label: 'Banquet & Events', icon: Compass },
    { label: 'Guest Directory', icon: Users },
    { label: 'Rates & Rules', icon: SlidersHorizontal },
    { label: 'QR Payments', icon: QrCode },
    { label: 'Night Audit', icon: Moon },
    { label: 'History Logs', icon: History },
    { label: 'Channel Manager', icon: RefreshCw },
    { label: 'Direct Booking Engine', icon: Globe },
    { label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-16 bg-[#162534] flex flex-col items-center py-3 select-none flex-shrink-0 z-30 shadow-lg">
      {/* Zitlin Logo / Icon */}
      <div className="mb-4">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#2d5a88] to-[#3b82f6] flex items-center justify-center text-white font-bold text-lg shadow-md cursor-pointer hover:opacity-90">
          Z
        </div>
      </div>

      {/* Primary Nav Navigation */}
      <nav className="flex flex-col gap-1 w-full px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              title={item.label}
              className={`group relative flex items-center justify-center w-12 h-11 mx-auto rounded-lg transition-all duration-150 ${
                isActive
                  ? 'bg-[#23415c] text-white shadow-inner'
                  : 'text-[#8ea2b5] hover:text-white hover:bg-[#1c2e40]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.8} />
              
              {/* Tooltip on hover */}
              <span className="absolute left-14 ml-2 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                {item.label}
              </span>
            </button>
          );
        })}

        <div className="my-2 border-t border-slate-700/50 w-8 mx-auto" />

        {/* Secondary Modules (Visual indicators) */}
        {secondaryItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              title={item.label}
              className="group relative flex items-center justify-center w-12 h-10 mx-auto rounded-lg text-[#8ea2b5] hover:text-white hover:bg-[#1c2e40] transition-colors"
              onClick={() => alert(`Module: ${item.label} is available in full suite.`)}
            >
              <Icon className="w-4 h-4" strokeWidth={1.7} />
              <span className="absolute left-14 ml-2 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-2">
        <div
          title="Account Profile"
          className="w-9 h-9 rounded-full bg-slate-700 text-slate-200 flex items-center justify-center font-semibold text-xs border border-slate-600 cursor-pointer hover:border-slate-400"
        >
          PM
        </div>
      </div>
    </aside>
  );
};

