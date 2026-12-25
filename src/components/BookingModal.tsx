import React, { useState, useEffect } from 'react';
import type { Booking, RoomCategory, BookingStatus } from '../types/pms';
import { X, Trash2, Calendar, User, DollarSign, Bed } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  booking?: Booking | null;
  initialRoomId?: string;
  initialDate?: string;
  categories: RoomCategory[];
  onClose: () => void;
  onSave: (booking: Booking) => void;
  onDelete?: (bookingId: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  booking,
  initialRoomId,
  initialDate,
  categories,
  onClose,
  onSave,
  onDelete,
}) => {
  const [formData, setFormData] = useState<Partial<Booking>>({
    guestName: '',
    roomId: '101',
    startDate: '2026-08-26',
    endDate: '2026-08-29',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 360,
  });

  const allRooms = categories.flatMap(c => c.rooms);

  useEffect(() => {
    if (booking) {
      setFormData(booking);
    } else {
      setFormData({
        id: 'b-' + Date.now(),
        roomId: initialRoomId || '101',
        guestName: '',
        startDate: initialDate || '2026-08-26',
        endDate: initialDate
          ? new Date(new Date(initialDate).getTime() + 3 * 86400000).toISOString().split('T')[0]
          : '2026-08-29',
        status: 'confirmed',
        mealPlan: 'Continental Plan',
        adults: 2,
        children: 0,
        channel: 'direct',
        totalAmount: 360,
      });
    }
  }, [booking, initialRoomId, initialDate, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.guestName || !formData.roomId || !formData.startDate || !formData.endDate) {
      alert('Please fill in the required fields (Guest Name, Room, Dates)');
      return;
    }
    onSave(formData as Booking);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bed className="w-5 h-5 text-[#2d5a88]" />
            <h2 className="text-base font-bold text-slate-800">
              {booking ? 'Reservation Details' : 'New Room Booking'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {/* Guest Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Guest Name *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                required
                value={formData.guestName || ''}
                onChange={e => setFormData({ ...formData, guestName: e.target.value })}
                placeholder="e.g. Amelie Rousseau"
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] focus:border-transparent font-medium text-slate-800"
              />
            </div>
          </div>

          {/* Room & Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Room Assigned *
              </label>
              <select
                value={formData.roomId}
                onChange={e => setFormData({ ...formData, roomId: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] bg-white text-slate-800 font-medium"
              >
                {allRooms.map(r => (
                  <option key={r.id} value={r.id}>
                    Room {r.number}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Status
              </label>
              <select
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value as BookingStatus })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] bg-white text-slate-800 font-medium"
              >
                <option value="confirmed">Confirmed</option>
                <option value="in_house">In House</option>
                <option value="on_hold">On Hold</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Check-in Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] font-medium text-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Check-out Date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={e => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] font-medium text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Occupancy & Plan */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Adults
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={formData.adults ?? 2}
                onChange={e => setFormData({ ...formData, adults: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Children
              </label>
              <input
                type="number"
                min="0"
                max="10"
                value={formData.children ?? 0}
                onChange={e => setFormData({ ...formData, children: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] font-medium text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Channel
              </label>
              <select
                value={formData.channel}
                onChange={e => setFormData({ ...formData, channel: e.target.value as any })}
                className="w-full px-2 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] bg-white font-medium text-slate-800"
              >
                <option value="direct">Direct</option>
                <option value="airbnb">Airbnb</option>
                <option value="booking.com">Booking.com</option>
                <option value="expedia">Expedia</option>
              </select>
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Total Amount (€)
            </label>
            <div className="relative">
              <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="number"
                value={formData.totalAmount ?? 360}
                onChange={e => setFormData({ ...formData, totalAmount: parseFloat(e.target.value) || 0 })}
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d5a88] font-medium text-slate-800"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
            {booking && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  if (confirm('Cancel and delete this booking?')) {
                    onDelete(booking.id);
                    onClose();
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            ) : <div />}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-[#2d5a88] hover:bg-[#22466b] rounded-lg shadow-sm transition-colors"
              >
                Save Reservation
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
