import React, { useState } from 'react';
import type { RoomCategory, Room, RoomStatus } from '../types/pms';
import { Check, Brush, Wrench, ShieldAlert } from 'lucide-react';

interface HousekeepingBoardProps {
  categories: RoomCategory[];
  onUpdateRoomStatus: (roomId: string, newStatus: RoomStatus) => void;
}

export const HousekeepingBoard: React.FC<HousekeepingBoardProps> = ({
  categories,
  onUpdateRoomStatus,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Flatten all rooms
  const allRooms: Room[] = categories.flatMap(c => c.rooms);

  // Status counts
  const counts = {
    all: allRooms.length,
    vacant_dirty: allRooms.filter(r => r.status === 'vacant_dirty').length,
    vacant_clean: allRooms.filter(r => r.status === 'vacant_clean').length,
    in_house_dirty: allRooms.filter(r => r.status === 'in_house_dirty').length,
    in_house_clean: allRooms.filter(r => r.status === 'in_house_clean').length,
    maintenance: allRooms.filter(r => r.status === 'maintenance').length,
    dnd: 0,
    out_of_order: 0,
  };

  const filterButtons = [
    { id: 'all', label: 'All rooms', count: counts.all, dotColor: 'bg-slate-500' },
    { id: 'vacant_dirty', label: 'Vacant Dirty', count: counts.vacant_dirty, dotColor: 'bg-amber-500' },
    { id: 'vacant_clean', label: 'Vacant Clean', count: counts.vacant_clean, dotColor: 'bg-emerald-500' },
    { id: 'in_house_dirty', label: 'In-house Dirty', count: counts.in_house_dirty, dotColor: 'bg-yellow-600' },
    { id: 'in_house_clean', label: 'In-house Clean', count: counts.in_house_clean, dotColor: 'bg-blue-600' },
    { id: 'dnd', label: 'DND', count: counts.dnd, dotColor: 'bg-purple-600' },
    { id: 'out_of_order', label: 'Out of Order', count: counts.out_of_order, dotColor: 'bg-slate-400' },
    { id: 'maintenance', label: 'Maintenance', count: counts.maintenance, dotColor: 'bg-red-600' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#f5f7fa]">
      {/* Filter Tabs Ribbon */}
      <div className="flex flex-wrap items-center gap-2 mb-6 bg-white p-2.5 rounded-lg border border-slate-200 shadow-sm">
        {filterButtons.map(btn => {
          const isActive = activeFilter === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-slate-100 border border-slate-300 text-slate-800 shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${btn.dotColor}`} />
              <span>{btn.count}</span>
              <span className="font-normal text-slate-500">{btn.label}</span>
            </button>
          );
        })}
      </div>

      {/* Room Category Sections */}
      <div className="flex flex-col gap-6">
        {categories.map(category => {
          const filteredRooms = category.rooms.filter(room => {
            if (activeFilter === 'all') return true;
            return room.status === activeFilter;
          });

          if (filteredRooms.length === 0) return null;

          return (
            <div key={category.id} className="flex flex-col gap-3">
              <h2 className="text-sm font-bold text-slate-700">
                {category.name}{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({filteredRooms.length})
                </span>
              </h2>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredRooms.map(room => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    onStatusChange={(status) => onUpdateRoomStatus(room.id, status)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface RoomCardProps {
  room: Room;
  onStatusChange: (status: RoomStatus) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onStatusChange }) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  // Status visual configurations matching Zitlin screenshot
  const getStatusConfig = (status: RoomStatus) => {
    switch (status) {
      case 'in_house_dirty':
        return {
          label: 'IN-HOUSE DIRTY',
          badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
          borderColor: 'border-l-amber-500',
          icon: Brush,
        };
      case 'vacant_dirty':
        return {
          label: 'VACANT DIRTY',
          badgeBg: 'bg-orange-50 text-orange-800 border-orange-200',
          borderColor: 'border-l-orange-500',
          icon: Brush,
        };
      case 'in_house_clean':
        return {
          label: 'IN-HOUSE CLEAN',
          badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
          borderColor: 'border-l-blue-500',
          icon: Check,
        };
      case 'vacant_clean':
        return {
          label: 'VACANT CLEAN',
          badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          borderColor: 'border-l-emerald-500',
          icon: Check,
        };
      case 'maintenance':
        return {
          label: 'MAINTENANCE',
          badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
          borderColor: 'border-l-rose-500',
          icon: Wrench,
        };
      default:
        return {
          label: 'OUT OF ORDER',
          badgeBg: 'bg-slate-100 text-slate-700 border-slate-200',
          borderColor: 'border-l-slate-400',
          icon: ShieldAlert,
        };
    }
  };

  const config = getStatusConfig(room.status);
  const Icon = config.icon;

  return (
    <div
      className={`bg-white rounded-lg p-4 shadow-sm border border-slate-200 border-l-4 ${config.borderColor} flex flex-col justify-between min-h-[110px] relative transition-shadow hover:shadow-md`}
    >
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-lg font-bold text-slate-800">{room.number}</span>

          {/* Status Badge (Click to open quick switcher) */}
          <button
            onClick={() => setShowStatusMenu(!showStatusMenu)}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wide cursor-pointer hover:opacity-85 ${config.badgeBg}`}
          >
            <Icon className="w-3 h-3" />
            <span>{config.label}</span>
          </button>
        </div>

        {/* Guest Name or Description */}
        {room.currentGuest ? (
          <p className="text-xs font-medium text-slate-700 truncate">{room.currentGuest}</p>
        ) : (
          <p className="text-xs text-slate-400 italic">No guest assigned</p>
        )}
      </div>

      {/* Departure info */}
      {room.departureTime && (
        <span className="text-[11px] text-slate-500 font-normal mt-2">
          Departs {room.departureTime}
        </span>
      )}

      {/* Quick Status Change Dropdown */}
      {showStatusMenu && (
        <div className="absolute top-10 right-3 z-30 bg-white border border-slate-200 rounded-lg shadow-xl p-1.5 flex flex-col gap-1 w-44">
          <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Change status</span>
          <button
            onClick={() => { onStatusChange('vacant_clean'); setShowStatusMenu(false); }}
            className="text-left text-xs px-2 py-1 rounded hover:bg-emerald-50 text-emerald-700 font-medium"
          >
            Vacant Clean
          </button>
          <button
            onClick={() => { onStatusChange('vacant_dirty'); setShowStatusMenu(false); }}
            className="text-left text-xs px-2 py-1 rounded hover:bg-amber-50 text-amber-700 font-medium"
          >
            Vacant Dirty
          </button>
          <button
            onClick={() => { onStatusChange('in_house_clean'); setShowStatusMenu(false); }}
            className="text-left text-xs px-2 py-1 rounded hover:bg-blue-50 text-blue-700 font-medium"
          >
            In-House Clean
          </button>
          <button
            onClick={() => { onStatusChange('in_house_dirty'); setShowStatusMenu(false); }}
            className="text-left text-xs px-2 py-1 rounded hover:bg-yellow-50 text-yellow-800 font-medium"
          >
            In-House Dirty
          </button>
          <button
            onClick={() => { onStatusChange('maintenance'); setShowStatusMenu(false); }}
            className="text-left text-xs px-2 py-1 rounded hover:bg-rose-50 text-rose-700 font-medium"
          >
            Maintenance
          </button>
        </div>
      )}
    </div>
  );
};
