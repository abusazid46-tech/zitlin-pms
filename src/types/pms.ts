export type RoomStatus =
  | 'vacant_clean'
  | 'vacant_dirty'
  | 'in_house_clean'
  | 'in_house_dirty'
  | 'maintenance'
  | 'out_of_order'
  | 'dnd';

export type BookingStatus = 'confirmed' | 'in_house' | 'on_hold' | 'maintenance';

export interface Room {
  id: string;
  number: string;
  categoryId: string;
  status: RoomStatus;
  currentGuest?: string;
  departureTime?: string;
}

export interface RoomCategory {
  id: string;
  name: string;
  shortCode: string;
  basePrice: number;
  rooms: Room[];
}

export interface Booking {
  id: string;
  roomId: string;
  guestName: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  status: BookingStatus;
  mealPlan?: string;
  adults: number;
  children: number;
  channel?: 'direct' | 'airbnb' | 'booking.com' | 'expedia';
  notes?: string;
  ratePerNight?: number;
  totalAmount?: number;
}

export interface KPIStats {
  guestsInHouse: number;
  roomsFree: number;
  unassigned: number;
  arrivals: number;
  departures: number;
  continuing: number;
}

