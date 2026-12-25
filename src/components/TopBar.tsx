import React from 'react';
import { RefreshCw, Zap, Calendar, MoreVertical, Plus } from 'lucide-react';
import type { NavTab } from './Sidebar';

interface TopBarProps {
  activeTab: NavTab;
  dateRangeText: string;
  onRefresh: () => void;
  onOpenNewBooking: () => void;
  onDateChangeModal: () => void;
  onRateCheckModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  dateRangeText,
  onRefresh,
  onOpenNewBooking,
  onDateChangeModal,
  onRateCheckModal,
}) => {
  const getTitle = () => {
    switch (activeTab) {
      case 'bookings':
        return 'Bookings';
      case 'operations':
        return 'Daily Operations';
      case 'housekeeping':
        return 'Room status';
      case 'reports':
        return 'Financial Reports';
      default:
        return 'Bookings';
    }
  };

  return (
    <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between flex-shrink-0 z-20">
      {/* Title & Date range */}
      <div className="flex items-baseline gap-3">
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">{getTitle()}</h1>
        <span className="text-sm font-normal text-slate-500">{dateRangeText}</span>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onRefresh}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
          <span>Refresh</span>
        </button>

        <button
          onClick={onRateCheckModal}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
        >
          <Zap className="w-3.5 h-3.5 text-blue-600" />
          <span>Check rates</span>
        </button>

        <button
          onClick={onDateChangeModal}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
        >
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>Change Dates</span>
        </button>

        <div className="h-5 w-[1px] bg-slate-200 mx-1" />

        <button
          onClick={onOpenNewBooking}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#2d5a88] hover:bg-[#23476d] rounded-md shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Booking</span>
        </button>

        <button
          title="More Options"
          className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
