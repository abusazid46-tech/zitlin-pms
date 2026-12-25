import React, { useState } from 'react';
import type { Booking, KPIStats } from '../types/pms';
import { Users, Copy, Moon, AlertCircle } from 'lucide-react';

interface OperationalCardsProps {
  bookings: Booking[];
  kpis: KPIStats;
  onSelectBooking: (booking: Booking) => void;
}

export const OperationalCards: React.FC<OperationalCardsProps> = ({
  bookings,
  kpis,
  onSelectBooking,
}) => {
  const [selectedDayIndex, setSelectedDayIndex] = useState(7); // default 'Sun 23'

  const ribbonDays = [
    { dayName: 'Sun', date: 16 },
    { dayName: 'Mon', date: 17 },
    { dayName: 'Tue', date: 18 },
    { dayName: 'Wed', date: 19 },
    { dayName: 'Thu', date: 20 },
    { dayName: 'Fri', date: 21 },
    { dayName: 'Sat', date: 22 },
    { dayName: 'Sun', date: 23 },
    { dayName: 'Mon', date: 24 },
    { dayName: 'Tue', date: 25 },
    { dayName: 'Wed', date: 26 },
    { dayName: 'Thu', date: 27 },
    { dayName: 'Fri', date: 28 },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#f5f7fa] flex flex-col gap-6">
      {/* Horizontal Date Ribbon */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-200">
        {ribbonDays.map((item, idx) => {
          const isActive = idx === selectedDayIndex;
          return (
            <button
              key={idx}
              onClick={() => setSelectedDayIndex(idx)}
              className={`flex flex-col items-center justify-center min-w-[56px] py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[#5b4a82] text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span className={`text-[11px] font-normal ${isActive ? 'text-purple-200' : 'text-slate-400'}`}>
                {item.dayName}
              </span>
              <span className="text-sm font-bold">{item.date}</span>
            </button>
          );
        })}
      </div>

      {/* KPI Stats Ribbon (Dark Purple matching Zitlin screenshot) */}
      <div className="bg-[#4a415a] rounded-xl p-5 text-white shadow-sm flex flex-wrap items-center justify-around gap-4 divide-y sm:divide-y-0 sm:divide-x divide-purple-300/20">
        <div className="flex flex-col items-center px-4">
          <span className="text-2xl font-bold">{kpis.guestsInHouse}</span>
          <span className="text-xs text-purple-200">Guests in-house</span>
        </div>
        <div className="flex flex-col items-center px-4">
          <span className="text-2xl font-bold">{kpis.roomsFree}</span>
          <span className="text-xs text-purple-200">Rooms free</span>
        </div>
        <div className="flex flex-col items-center px-4">
          <span className="text-2xl font-bold">{kpis.unassigned}</span>
          <span className="text-xs text-purple-200">Unassigned</span>
        </div>
        <div className="flex flex-col items-center px-4">
          <span className="text-2xl font-bold">{kpis.arrivals}</span>
          <span className="text-xs text-purple-200">Arrivals</span>
        </div>
        <div className="flex flex-col items-center px-4">
          <span className="text-2xl font-bold">{kpis.departures}</span>
          <span className="text-xs text-purple-200">Departures</span>
        </div>
        <div className="flex flex-col items-center px-4">
          <span className="text-2xl font-bold">{kpis.continuing}</span>
          <span className="text-xs text-purple-200">Continuing</span>
        </div>
      </div>

      {/* Continuing Stays Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-slate-800">Continuing</h2>
          <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800">
            <Copy className="w-3.5 h-3.5" />
            <span>Copy</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bookings
            .filter(b => b.status === 'confirmed' || b.status === 'in_house')
            .slice(0, 6)
            .map(booking => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onClick={() => onSelectBooking(booking)}
              />
            ))}
        </div>
      </div>

      {/* Check-ins Section */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-slate-800">Check-ins</h2>
          <button className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800">
            <Copy className="w-3.5 h-3.5" />
            <span>Copy</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            onClick={() => onSelectBooking(bookings[0])}
            className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow relative"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <div>
                  <span className="text-xs text-slate-400 font-medium">Continental Plan • Standard Double</span>
                  <p className="text-xs text-slate-500">Aug 23 14:00 → Aug 26 11:00</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                ON HOLD
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-sm font-bold text-slate-800">Ingrid Solberg</span>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Moon className="w-3 h-3 text-purple-600" /> 3 nights
                </span>
                <span className="flex items-center gap-1 font-semibold text-slate-700">
                  <Users className="w-3 h-3 text-blue-600" /> 2
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface BookingCardProps {
  booking: Booking;
  onClick: () => void;
}

const BookingCard: React.FC<BookingCardProps> = ({ booking, onClick }) => {
  const getBadge = () => {
    if (booking.status === 'in_house') {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
          IN HOUSE
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#2d5a88] text-white">
        CONFIRMED
      </span>
    );
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md transition-shadow relative overflow-hidden"
    >
      <div>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-800">{booking.roomId}</span>
            <span className="text-xs text-slate-500">
              {booking.mealPlan || 'Continental Plan'}
            </span>
          </div>
          {getBadge()}
        </div>

        <p className="text-xs text-slate-400 mt-1">
          {booking.startDate} 14:00 → {booking.endDate} 11:00
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-sm font-bold text-slate-800 truncate">{booking.guestName}</span>
        <div className="flex items-center gap-3 text-xs text-slate-500 flex-shrink-0">
          <span className="flex items-center gap-1">
            <Moon className="w-3 h-3 text-purple-600" /> 3 nights
          </span>
          <span className="flex items-center gap-1 font-semibold text-slate-700">
            <Users className="w-3 h-3 text-blue-600" /> {booking.adults}
            {booking.children > 0 && <span className="text-amber-600">+{booking.children}</span>}
          </span>
        </div>
      </div>
    </div>
  );
};
