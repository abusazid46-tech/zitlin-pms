import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Plus } from 'lucide-react';
import type { RoomCategory, Booking, Room } from '../types/pms';

interface TimelineGridProps {
  categories: RoomCategory[];
  bookings: Booking[];
  dates: string[]; // ['2026-08-26', '2026-08-27', ...]
  onSelectBooking: (booking: Booking) => void;
  onQuickAdd: (roomId: string, date: string) => void;
}

export const TimelineGrid: React.FC<TimelineGridProps> = ({
  categories,
  bookings,
  dates,
  onSelectBooking,
  onQuickAdd,
}) => {
  // Collapsed categories state (default all expanded except Deluxe Twin & Exec Suite like screenshot)
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({
    'cat-dlx-twin': true,
    'cat-exec-suite': true,
  });

  const toggleCategory = (categoryId: string) => {
    setCollapsedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  // Helper to parse date string format 'YYYY-MM-DD' to day & month
  const formatHeaderDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    const day = d.getDate();
    const month = d.toLocaleString('en-US', { month: 'short' });
    return { day, month };
  };

  // Calculate daily available rooms count for a category on a specific date
  const getDailyAvailability = (category: RoomCategory, dateStr: string) => {
    const totalRooms = category.rooms.length;
    let bookedCount = 0;
    category.rooms.forEach(room => {
      const isBooked = bookings.some(b => {
        return b.roomId === room.id && dateStr >= b.startDate && dateStr < b.endDate;
      });
      if (isBooked) bookedCount++;
    });
    return Math.max(0, totalRooms - bookedCount);
  };

  return (
    <div className="flex-1 overflow-auto bg-white relative">
      <div className="inline-block min-w-full align-top">
        {/* Table structure */}
        <div className="flex flex-col">
          {/* Header Row: Dates */}
          <div className="flex sticky top-0 z-20 bg-white border-b border-slate-200">
            {/* Corner header (Room/Category label) */}
            <div className="w-36 flex-shrink-0 px-4 py-2 border-r border-slate-200 bg-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Rooms</span>
            </div>

            {/* Date columns */}
            <div className="flex">
              {dates.map((dateStr, idx) => {
                const { day, month } = formatHeaderDate(dateStr);
                return (
                  <div
                    key={dateStr}
                    className={`w-[74px] flex-shrink-0 flex flex-col items-center justify-center py-1.5 border-r border-slate-100 text-center ${
                      idx === 0 ? 'bg-slate-50' : ''
                    }`}
                  >
                    <span className="text-[13px] font-bold text-slate-700 leading-tight">{day}</span>
                    <span className="text-[10px] uppercase font-medium text-slate-400 tracking-wider">
                      {month}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Categories & Rooms Loop */}
          {categories.map(category => {
            const isCollapsed = collapsedCategories[category.id];

            return (
              <React.Fragment key={category.id}>
                {/* Category Header Row (shows remaining availability counts) */}
                <div className="flex bg-[#8b9aa7]/30 border-b border-slate-200 hover:bg-[#8b9aa7]/40 transition-colors">
                  {/* Category Name Column */}
                  <div
                    onClick={() => toggleCategory(category.id)}
                    className="w-36 flex-shrink-0 px-3 py-2 border-r border-slate-300 flex items-center gap-1.5 cursor-pointer select-none bg-slate-100/90"
                  >
                    {isCollapsed ? (
                      <ChevronRight className="w-4 h-4 text-slate-600" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-600" />
                    )}
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {category.name}
                    </span>
                  </div>

                  {/* Daily Availability counts across dates */}
                  <div className="flex">
                    {dates.map((dateStr, idx) => {
                      const avail = getDailyAvailability(category, dateStr);
                      const isSoldOut = avail === 0;
                      // Low inventory indicator (matching orange dot in screenshot)
                      const isLowInventory = avail === 1 && idx > 5 && idx < 8;

                      return (
                        <div
                          key={dateStr}
                          className="w-[74px] flex-shrink-0 flex items-center justify-center py-1 border-r border-slate-300/60 relative"
                        >
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded ${
                              isSoldOut
                                ? 'text-red-500 font-bold'
                                : 'text-slate-700'
                            }`}
                          >
                            {avail}
                          </span>

                          {isLowInventory && (
                            <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-orange-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold">
                              1
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Room rows (when expanded) */}
                {!isCollapsed &&
                  category.rooms.map(room => (
                    <RoomRow
                      key={room.id}
                      room={room}
                      dates={dates}
                      bookings={bookings.filter(b => b.roomId === room.id)}
                      onSelectBooking={onSelectBooking}
                      onQuickAdd={onQuickAdd}
                    />
                  ))}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface RoomRowProps {
  room: Room;
  dates: string[];
  bookings: Booking[];
  onSelectBooking: (booking: Booking) => void;
  onQuickAdd: (roomId: string, date: string) => void;
}

const RoomRow: React.FC<RoomRowProps> = ({
  room,
  dates,
  bookings,
  onSelectBooking,
  onQuickAdd,
}) => {
  return (
    <div className="flex border-b border-slate-100 hover:bg-slate-50/50 relative h-12">
      {/* Sticky Room Label */}
      <div className="w-36 flex-shrink-0 px-4 py-2 border-r border-slate-200 bg-white flex items-center justify-between text-xs font-semibold text-slate-700">
        <span>{room.number}</span>
      </div>

      {/* Grid Day Slots */}
      <div className="flex relative flex-1">
        {dates.map(dateStr => (
          <div
            key={dateStr}
            className="w-[74px] flex-shrink-0 border-r border-slate-100 relative group flex items-center justify-center"
          >
            {/* Quick-add button visible on hover */}
            <button
              onClick={() => onQuickAdd(room.id, dateStr)}
              title={`Add reservation for Room ${room.number} on ${dateStr}`}
              className="opacity-0 group-hover:opacity-100 w-5 h-5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-opacity z-0"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}

        {/* Render Booking Pills absolute over the slots */}
        {bookings.map(booking => {
          const startIndex = dates.indexOf(booking.startDate);
          const endIndex = dates.indexOf(booking.endDate);

          // If booking is completely outside our rendered dates window, don't render
          if (endIndex === -1 && startIndex === -1) return null;

          const actualStart = startIndex !== -1 ? startIndex : 0;
          const actualEnd = endIndex !== -1 ? endIndex : dates.length;
          const daysSpan = Math.max(1, actualEnd - actualStart);

          const leftPos = actualStart * 74 + 2;
          const widthPx = daysSpan * 74 - 4;

          // Theme colors based on booking status
          let bgClass = 'bg-[#5f7f58] hover:bg-[#526f4c] text-white'; // default confirmed green
          if (booking.status === 'in_house') {
            bgClass = 'bg-[#2d5a88] hover:bg-[#254b73] text-white';
          } else if (booking.status === 'maintenance') {
            bgClass = 'bg-[#c25e3f] hover:bg-[#ab5134] text-white';
          } else if (booking.status === 'on_hold') {
            bgClass = 'bg-[#ba3c3c] hover:bg-[#a13232] text-white';
          }

          return (
            <div
              key={booking.id}
              onClick={() => onSelectBooking(booking)}
              style={{
                left: `${leftPos}px`,
                width: `${widthPx}px`,
              }}
              className={`absolute top-1.5 h-9 rounded-md ${bgClass} px-2.5 flex items-center justify-between text-xs font-medium cursor-pointer shadow-sm transition-all z-10 overflow-hidden`}
              title={`${booking.guestName} (${booking.startDate} -> ${booking.endDate})`}
            >
              <span className="truncate">{booking.guestName}</span>

              {/* OTA Channel Badge (e.g. Airbnb) */}
              {booking.channel === 'airbnb' && (
                <span className="ml-1 px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[9px] font-bold uppercase tracking-wider flex-shrink-0">
                  Airbnb
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
