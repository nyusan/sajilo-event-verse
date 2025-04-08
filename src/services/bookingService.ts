
import { Booking } from "../types";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock bookings data
const mockBookings: Booking[] = [];

export const bookingService = {
  // Create a new booking
  createBooking: async (bookingData: Omit<Booking, "id" | "bookingDate" | "status">): Promise<Booking> => {
    await delay(700);
    const newBooking: Booking = {
      ...bookingData,
      id: `booking_${Date.now()}`,
      bookingDate: new Date().toISOString(),
      status: "confirmed",
    };
    // In a real app, this would add to the database
    mockBookings.push(newBooking);
    return newBooking;
  },

  // Get user's bookings
  getUserBookings: async (userId: string): Promise<Booking[]> => {
    await delay(500);
    return mockBookings.filter(b => b.userId === userId);
  },

  // Get booking by ID
  getBookingById: async (id: string): Promise<Booking | null> => {
    await delay(300);
    const booking = mockBookings.find(b => b.id === id);
    return booking || null;
  },

  // Cancel booking
  cancelBooking: async (id: string): Promise<boolean> => {
    await delay(500);
    const bookingIndex = mockBookings.findIndex(b => b.id === id);
    if (bookingIndex === -1) return false;
    
    // Update booking status to cancelled
    mockBookings[bookingIndex].status = "cancelled";
    return true;
  },
};
