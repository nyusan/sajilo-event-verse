
import { Booking } from "../types";
import QRCode from "qrcode";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock bookings data
const mockBookings: Booking[] = [];

// Generate a random verification code
const generateVerificationCode = () => {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
};

// Generate QR code URL
const generateQRCode = async (verificationCode: string): Promise<string> => {
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(verificationCode);
    return qrCodeDataUrl;
  } catch (error) {
    console.error("Error generating QR code:", error);
    return "";
  }
};

export const bookingService = {
  // Create a new booking
  createBooking: async (bookingData: Omit<Booking, "id" | "bookingDate" | "status" | "verificationCode" | "qrCodeUrl" | "isVerified">): Promise<Booking> => {
    await delay(700);
    
    // Generate verification code
    const verificationCode = generateVerificationCode();
    
    // Generate QR code
    const qrCodeUrl = await generateQRCode(verificationCode);
    
    const newBooking: Booking = {
      ...bookingData,
      id: `booking_${Date.now()}`,
      bookingDate: new Date().toISOString(),
      status: "confirmed",
      verificationCode,
      qrCodeUrl,
      isVerified: false,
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
  
  // Verify ticket
  verifyTicket: async (verificationCode: string): Promise<{success: boolean; booking: Booking | null; message: string}> => {
    await delay(500);
    const bookingIndex = mockBookings.findIndex(b => b.verificationCode === verificationCode);
    
    if (bookingIndex === -1) {
      return { success: false, booking: null, message: "Invalid verification code" };
    }
    
    const booking = mockBookings[bookingIndex];
    
    if (booking.status === "cancelled") {
      return { success: false, booking, message: "This booking has been cancelled" };
    }
    
    if (booking.isVerified) {
      return { success: false, booking, message: "This ticket has already been verified" };
    }
    
    // Update booking status to verified
    mockBookings[bookingIndex].isVerified = true;
    mockBookings[bookingIndex].verifiedAt = new Date().toISOString();
    
    return { 
      success: true, 
      booking: mockBookings[bookingIndex], 
      message: "Ticket verified successfully" 
    };
  },
  
  // Get booking by verification code
  getBookingByVerificationCode: async (verificationCode: string): Promise<Booking | null> => {
    await delay(300);
    const booking = mockBookings.find(b => b.verificationCode === verificationCode);
    return booking || null;
  },

  // Additional methods for admin functionality

  // Get all bookings (for admin)
  getAllBookings: async (): Promise<Booking[]> => {
    await delay(500);
    return [...mockBookings];
  },

  // Update booking
  updateBooking: async (id: string, data: Partial<Booking>): Promise<Booking> => {
    await delay(500);
    const bookingIndex = mockBookings.findIndex(b => b.id === id);
    if (bookingIndex === -1) throw new Error("Booking not found");
    
    mockBookings[bookingIndex] = {
      ...mockBookings[bookingIndex],
      ...data
    };
    
    return mockBookings[bookingIndex];
  },

  // Delete booking (for admin)
  deleteBooking: async (id: string): Promise<boolean> => {
    await delay(500);
    const bookingIndex = mockBookings.findIndex(b => b.id === id);
    if (bookingIndex === -1) return false;
    
    mockBookings.splice(bookingIndex, 1);
    return true;
  },
};
