import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import type { NavTab } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { TimelineGrid } from './components/TimelineGrid';
import { HousekeepingBoard } from './components/HousekeepingBoard';
import { OperationalCards } from './components/OperationalCards';
import { ReportsView } from './components/ReportsView';
import { BookingModal } from './components/BookingModal';
import { INITIAL_CATEGORIES, INITIAL_BOOKINGS, MOCK_KPIS } from './data/mockData';
import type { Booking, RoomCategory, RoomStatus } from './types/pms';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('bookings');
  const [categories, setCategories] = useState<RoomCategory[]>(INITIAL_CATEGORIES);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [quickAddRoomId, setQuickAddRoomId] = useState<string | undefined>();
  const [quickAddDate, setQuickAddDate] = useState<string | undefined>();

  // Dates matching Zitlin screenshot: Aug 26 -> Sep 10, 2026
  const timelineDates = [
    '2026-08-26',
    '2026-08-27',
    '2026-08-28',
    '2026-08-29',
    '2026-08-30',
    '2026-08-31',
    '2026-09-01',
    '2026-09-02',
    '2026-09-03',
    '2026-09-04',
    '2026-09-05',
    '2026-09-06',
    '2026-09-07',
    '2026-09-08',
    '2026-09-09',
    '2026-09-10',
  ];

  // Save Booking (Add or Update)
  const handleSaveBooking = (booking: Booking) => {
    setBookings(prev => {
      const exists = prev.some(b => b.id === booking.id);
      if (exists) {
        return prev.map(b => (b.id === booking.id ? booking : b));
      }
      return [...prev, booking];
    });
  };

  // Delete Booking
  const handleDeleteBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  // Update Room Status
  const handleUpdateRoomStatus = (roomId: string, newStatus: RoomStatus) => {
    setCategories(prev =>
      prev.map(cat => ({
        ...cat,
        rooms: cat.rooms.map(r => (r.id === roomId ? { ...r, status: newStatus } : r)),
      }))
    );
  };

  // Quick Add from empty slot
  const handleQuickAdd = (roomId: string, date: string) => {
    setActiveBooking(null);
    setQuickAddRoomId(roomId);
    setQuickAddDate(date);
    setIsModalOpen(true);
  };

  // Open modal from top button
  const handleOpenNewBooking = () => {
    setActiveBooking(null);
    setQuickAddRoomId(undefined);
    setQuickAddDate(undefined);
    setIsModalOpen(true);
  };

  // Select existing booking
  const handleSelectBooking = (booking: Booking) => {
    setActiveBooking(booking);
    setQuickAddRoomId(undefined);
    setQuickAddDate(undefined);
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f5f7fa] font-sans antialiased text-slate-800">
      {/* 64px Left Icon Rail Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Bar */}
        <TopBar
          activeTab={activeTab}
          dateRangeText="Aug 26 → Sep 10, 2026"
          onRefresh={() => {}}
          onOpenNewBooking={handleOpenNewBooking}
          onDateChangeModal={() => alert('Date range is set to Aug 26 - Sep 10, 2026.')}
          onRateCheckModal={() => alert('Base rates: Standard Double: €120/night, Deluxe Twin: €165/night, Suite: €280/night, Villa: €450/night.')}
        />

        {/* Dynamic Tab Body */}
        <main className="flex-1 flex overflow-hidden relative">
          {activeTab === 'bookings' && (
            <TimelineGrid
              categories={categories}
              bookings={bookings}
              dates={timelineDates}
              onSelectBooking={handleSelectBooking}
              onQuickAdd={handleQuickAdd}
            />
          )}

          {activeTab === 'operations' && (
            <OperationalCards
              bookings={bookings}
              kpis={MOCK_KPIS}
              onSelectBooking={handleSelectBooking}
            />
          )}

          {activeTab === 'housekeeping' && (
            <HousekeepingBoard
              categories={categories}
              onUpdateRoomStatus={handleUpdateRoomStatus}
            />
          )}

          {activeTab === 'reports' && <ReportsView />}
        </main>
      </div>

      {/* Booking Form Modal */}
      <BookingModal
        isOpen={isModalOpen}
        booking={activeBooking}
        initialRoomId={quickAddRoomId}
        initialDate={quickAddDate}
        categories={categories}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveBooking}
        onDelete={handleDeleteBooking}
      />
    </div>
  );
}

export default App;
