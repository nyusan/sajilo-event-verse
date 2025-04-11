
import { SeatType } from "../components/seating/SeatLayout";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generate mock seats for an event
const generateSeats = (eventId: string): SeatType[] => {
  const seats: SeatType[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'];
  
  rows.forEach(row => {
    const seatsPerRow = row === 'A' || row === 'B' ? 12 : 16;
    for (let i = 1; i <= seatsPerRow; i++) {
      // Determine seat type and price based on row
      let type: "standard" | "premium" | "vip" = "standard";
      let price = 300;
      
      if (row === 'A' || row === 'B') {
        type = "vip";
        price = 600;
      } else if (row === 'C' || row === 'D' || row === 'E') {
        type = "premium";
        price = 450;
      }
      
      // Randomly mark some seats as unavailable (about 20%)
      const isAvailable = Math.random() > 0.2;
      
      seats.push({
        id: `${eventId}_${row}_${i}`,
        row,
        number: i,
        type,
        price,
        isAvailable,
      });
    }
  });
  
  return seats;
};

// Cache for generated seats to avoid regenerating on each call
const seatsCache: Record<string, SeatType[]> = {};

export const seatService = {
  // Get all seats for an event
  getEventSeats: async (eventId: string): Promise<SeatType[]> => {
    await delay(700);
    
    // Check if seats already exist in cache
    if (!seatsCache[eventId]) {
      seatsCache[eventId] = generateSeats(eventId);
    }
    
    return [...seatsCache[eventId]];
  },
  
  // Book selected seats
  bookSeats: async (eventId: string, seatIds: string[]): Promise<boolean> => {
    await delay(800);
    
    try {
      if (!seatsCache[eventId]) {
        seatsCache[eventId] = generateSeats(eventId);
      }
      
      // Mark selected seats as unavailable
      seatsCache[eventId] = seatsCache[eventId].map(seat => {
        if (seatIds.includes(seat.id)) {
          return { ...seat, isAvailable: false };
        }
        return seat;
      });
      
      return true;
    } catch (error) {
      console.error("Error booking seats:", error);
      return false;
    }
  },
  
  // Get seat by ID
  getSeatById: async (eventId: string, seatId: string): Promise<SeatType | null> => {
    await delay(300);
    
    if (!seatsCache[eventId]) {
      seatsCache[eventId] = generateSeats(eventId);
    }
    
    const seat = seatsCache[eventId].find(s => s.id === seatId);
    return seat || null;
  },
  
  // Get total price for selected seats
  calculateTotalPrice: (seats: SeatType[]): number => {
    return seats.reduce((total, seat) => total + seat.price, 0);
  },
  
  // Check if event has seating layout
  hasSeatingLayout: async (eventId: string): Promise<boolean> => {
    await delay(200);
    // For demo purposes, we'll use a pattern to determine if an event has a seating layout
    // In a real app, this would be a property of the event or a database query
    return eventId.includes("event_") && parseInt(eventId.split("_")[1]) % 2 === 0;
  }
};
