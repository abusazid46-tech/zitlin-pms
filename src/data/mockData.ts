import type { RoomCategory, Booking, KPIStats } from '../types/pms';

export const INITIAL_CATEGORIES: RoomCategory[] = [
  {
    id: 'cat-std-double',
    name: 'Standard Double',
    shortCode: 'STD-DBL',
    basePrice: 120,
    rooms: [
      { id: '101', number: '101', categoryId: 'cat-std-double', status: 'in_house_dirty', currentGuest: 'Amelie Rousseau' },
      { id: '102', number: '102', categoryId: 'cat-std-double', status: 'in_house_dirty', currentGuest: 'Priya Raghunathan' },
      { id: '103', number: '103', categoryId: 'cat-std-double', status: 'vacant_dirty', currentGuest: 'Sofia Marchetti' },
      { id: '104', number: '104', categoryId: 'cat-std-double', status: 'vacant_dirty', currentGuest: 'Mateo Fernandez' },
      { id: '105', number: '105', categoryId: 'cat-std-double', status: 'in_house_clean', currentGuest: 'Aisha Karim', departureTime: '11:00' },
      { id: '106', number: '106', categoryId: 'cat-std-double', status: 'vacant_clean' },
    ]
  },
  {
    id: 'cat-dlx-twin',
    name: 'Deluxe Twin',
    shortCode: 'DLX-TWN',
    basePrice: 165,
    rooms: [
      { id: '201', number: '201', categoryId: 'cat-dlx-twin', status: 'in_house_clean', currentGuest: 'Tomas Bergqvist' },
      { id: '202', number: '202', categoryId: 'cat-dlx-twin', status: 'vacant_clean', currentGuest: 'Hiroshi Tanaka' },
      { id: '203', number: '203', categoryId: 'cat-dlx-twin', status: 'maintenance' },
      { id: '204', number: '204', categoryId: 'cat-dlx-twin', status: 'vacant_clean' },
      { id: '205', number: '205', categoryId: 'cat-dlx-twin', status: 'in_house_clean', currentGuest: 'Ravi Chandran', departureTime: '11:00' },
    ]
  },
  {
    id: 'cat-exec-suite',
    name: 'Executive Suite',
    shortCode: 'EXEC-STE',
    basePrice: 280,
    rooms: [
      { id: '301', number: '301', categoryId: 'cat-exec-suite', status: 'vacant_clean' },
      { id: '302', number: '302', categoryId: 'cat-exec-suite', status: 'in_house_clean', currentGuest: 'Daniel Okonkwo' },
      { id: '303', number: '303', categoryId: 'cat-exec-suite', status: 'vacant_clean' },
    ]
  },
  {
    id: 'cat-garden-villa',
    name: 'Garden Villa',
    shortCode: 'GDN-VLA',
    basePrice: 450,
    rooms: [
      { id: 'V1', number: 'V1', categoryId: 'cat-garden-villa', status: 'vacant_clean', currentGuest: 'Clara Lindqvist' },
      { id: 'V2', number: 'V2', categoryId: 'cat-garden-villa', status: 'vacant_clean', currentGuest: 'Mei Ling Chen' },
    ]
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  // Room 101
  {
    id: 'b-101-1',
    roomId: '101',
    guestName: 'Amelie Rousseau',
    startDate: '2026-08-26',
    endDate: '2026-08-31',
    status: 'in_house',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 600,
  },
  {
    id: 'b-101-2',
    roomId: '101',
    guestName: 'Katarina Novak',
    startDate: '2026-08-31',
    endDate: '2026-09-04',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 1,
    children: 0,
    channel: 'direct',
    totalAmount: 480,
  },
  {
    id: 'b-101-3',
    roomId: '101',
    guestName: 'Anneke De Vries',
    startDate: '2026-09-07',
    endDate: '2026-09-10',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 360,
  },

  // Room 102
  {
    id: 'b-102-1',
    roomId: '102',
    guestName: 'Priya Raghunathan',
    startDate: '2026-08-28',
    endDate: '2026-09-01',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 1,
    channel: 'direct',
    totalAmount: 480,
  },

  // Room 103
  {
    id: 'b-103-1',
    roomId: '103',
    guestName: 'Jonas Lehmann',
    startDate: '2026-08-28',
    endDate: '2026-08-29',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 1,
    children: 0,
    channel: 'direct',
    totalAmount: 120,
  },
  {
    id: 'b-103-2',
    roomId: '103',
    guestName: 'Sofia Marchetti',
    startDate: '2026-08-29',
    endDate: '2026-09-01',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 360,
  },
  {
    id: 'b-103-3',
    roomId: '103',
    guestName: 'Katarina Novak',
    startDate: '2026-09-01',
    endDate: '2026-09-04',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 1,
    children: 0,
    channel: 'direct',
    totalAmount: 360,
  },

  // Room 104
  {
    id: 'b-104-1',
    roomId: '104',
    guestName: 'Karim Belkacem',
    startDate: '2026-08-26',
    endDate: '2026-08-28',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 1,
    channel: 'direct',
    totalAmount: 240,
  },
  {
    id: 'b-104-2',
    roomId: '104',
    guestName: 'Mateo Fernandez',
    startDate: '2026-08-31',
    endDate: '2026-09-03',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 1,
    channel: 'direct',
    totalAmount: 360,
  },

  // Room 105
  {
    id: 'b-105-1',
    roomId: '105',
    guestName: 'Aisha Karim',
    startDate: '2026-08-26',
    endDate: '2026-08-31',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 1,
    children: 0,
    channel: 'direct',
    totalAmount: 600,
  },

  // Room 106
  {
    id: 'b-106-1',
    roomId: '106',
    guestName: 'Jonas Lehmann',
    startDate: '2026-08-26',
    endDate: '2026-08-28',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 240,
  },
  {
    id: 'b-106-2',
    roomId: '106',
    guestName: 'Bathroom refit — tiling and re-grouting',
    startDate: '2026-08-31',
    endDate: '2026-09-03',
    status: 'maintenance',
    adults: 0,
    children: 0,
    notes: 'Floor drain fix and re-caulking'
  },

  // Deluxe Twin 201
  {
    id: 'b-201-1',
    roomId: '201',
    guestName: 'Oliver Whitfield',
    startDate: '2026-08-22',
    endDate: '2026-08-27',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 825,
  },

  // Deluxe Twin 202
  {
    id: 'b-202-1',
    roomId: '202',
    guestName: 'Hiroshi Tanaka',
    startDate: '2026-08-20',
    endDate: '2026-08-24',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'direct',
    totalAmount: 660,
  },

  // Executive Suite 302
  {
    id: 'b-302-1',
    roomId: '302',
    guestName: 'Daniel Okonkwo',
    startDate: '2026-08-19',
    endDate: '2026-08-24',
    status: 'in_house',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 1,
    channel: 'direct',
    totalAmount: 1400,
  },

  // Garden Villa V1
  {
    id: 'b-v1-1',
    roomId: 'V1',
    guestName: 'Clara Lindqvist',
    startDate: '2026-08-28',
    endDate: '2026-09-04',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 4,
    children: 0,
    channel: 'direct',
    totalAmount: 3150,
  },

  // Garden Villa V2
  {
    id: 'b-v2-1',
    roomId: 'V2',
    guestName: 'Mei Ling Chen',
    startDate: '2026-09-01',
    endDate: '2026-09-05',
    status: 'confirmed',
    mealPlan: 'Continental Plan',
    adults: 2,
    children: 0,
    channel: 'airbnb',
    totalAmount: 1800,
  }
];

export const MOCK_KPIS: KPIStats = {
  guestsInHouse: 20,
  roomsFree: 9,
  unassigned: 1,
  arrivals: 1,
  departures: 2,
  continuing: 6,
};
