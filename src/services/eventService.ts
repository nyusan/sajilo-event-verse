
import { Event } from "../types";
import { mockEvents } from "./mockData";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Update mock events to include new status and createdBy fields
mockEvents.forEach(event => {
  if (!event.status) {
    event.status = "approved";
  }
  if (!event.createdBy) {
    event.createdBy = "artist";
  }
});

export const eventService = {
  // Get all events
  getAllEvents: async (): Promise<Event[]> => {
    await delay(500); // simulate network delay
    return [...mockEvents];
  },

  // Get events that are approved and ready for booking
  getPublicEvents: async (): Promise<Event[]> => {
    await delay(500);
    return mockEvents.filter(e => e.status === "approved");
  },

  // Get featured events (random selection for demo)
  getFeaturedEvents: async (): Promise<Event[]> => {
    await delay(300);
    // Get 3 random approved events for featured section
    const approvedEvents = mockEvents.filter(e => e.status === "approved");
    const shuffled = [...approvedEvents].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  },

  // Get event by ID
  getEventById: async (id: string): Promise<Event | null> => {
    await delay(300);
    const event = mockEvents.find(e => e.id === id);
    return event || null;
  },

  // Search events
  searchEvents: async (query: string): Promise<Event[]> => {
    await delay(400);
    const searchTerm = query.toLowerCase();
    return mockEvents.filter(
      event => 
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm) ||
        event.category.toLowerCase().includes(searchTerm) ||
        event.location.toLowerCase().includes(searchTerm)
    );
  },

  // Create a new event
  createEvent: async (eventData: Omit<Event, "id" | "createdAt" | "status">): Promise<Event> => {
    await delay(700);
    
    // Determine initial status based on who created the event
    let initialStatus: "draft" | "pending" | "approved";
    if (eventData.createdBy === "admin") {
      initialStatus = "approved"; // Admin-created events are automatically approved
    } else if (eventData.createdBy === "artist") {
      initialStatus = "pending"; // Artist-created events need approval
    } else {
      initialStatus = "draft"; // Event manager events start as drafts
    }
    
    const newEvent: Event = {
      ...eventData,
      id: `event_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: initialStatus,
    };
    
    // In a real app, this would add to the database
    mockEvents.push(newEvent);
    return newEvent;
  },

  // Update event details
  updateEvent: async (id: string, eventData: Partial<Event>): Promise<Event | null> => {
    await delay(600);
    const eventIndex = mockEvents.findIndex(e => e.id === id);
    if (eventIndex === -1) return null;
    
    // In a real app, this would update the database
    const updatedEvent = {
      ...mockEvents[eventIndex],
      ...eventData,
    };
    
    mockEvents[eventIndex] = updatedEvent;
    return updatedEvent;
  },

  // Delete an event
  deleteEvent: async (id: string): Promise<boolean> => {
    await delay(500);
    const eventIndex = mockEvents.findIndex(e => e.id === id);
    if (eventIndex === -1) return false;
    
    mockEvents.splice(eventIndex, 1);
    return true;
  },

  // Get events by category
  getEventsByCategory: async (category: string): Promise<Event[]> => {
    await delay(400);
    return mockEvents.filter(e => e.category.toLowerCase() === category.toLowerCase());
  },

  // Get events by artist
  getEventsByArtist: async (artistId: string): Promise<Event[]> => {
    await delay(400);
    return mockEvents.filter(e => e.artistId === artistId);
  },
  
  // Get events by status
  getEventsByStatus: async (status: "draft" | "pending" | "approved" | "rejected"): Promise<Event[]> => {
    await delay(400);
    return mockEvents.filter(e => e.status === status);
  },
  
  // Update event status
  updateEventStatus: async (id: string, status: "draft" | "pending" | "approved" | "rejected"): Promise<Event | null> => {
    await delay(500);
    const eventIndex = mockEvents.findIndex(e => e.id === id);
    if (eventIndex === -1) return null;
    
    mockEvents[eventIndex].status = status;
    return mockEvents[eventIndex];
  },
  
  // Get events pending approval
  getPendingEvents: async (): Promise<Event[]> => {
    await delay(400);
    return mockEvents.filter(e => e.status === "pending");
  },
};
