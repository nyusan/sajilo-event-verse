
import { Event } from "../types";
import { mockEvents } from "./mockData";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const eventService = {
  // Get all events
  getAllEvents: async (): Promise<Event[]> => {
    await delay(500); // simulate network delay
    return [...mockEvents];
  },

  // Get featured events (random selection for demo)
  getFeaturedEvents: async (): Promise<Event[]> => {
    await delay(300);
    // Get 3 random events for featured section
    const shuffled = [...mockEvents].sort(() => 0.5 - Math.random());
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

  // Create a new event (for artists)
  createEvent: async (eventData: Omit<Event, "id" | "createdAt">): Promise<Event> => {
    await delay(700);
    const newEvent: Event = {
      ...eventData,
      id: `${mockEvents.length + 1}`,
      createdAt: new Date().toISOString(),
    };
    // In a real app, this would add to the database
    // For the mock, we'll just return the new event
    return newEvent;
  },

  // Update event details
  updateEvent: async (id: string, eventData: Partial<Event>): Promise<Event | null> => {
    await delay(600);
    const eventIndex = mockEvents.findIndex(e => e.id === id);
    if (eventIndex === -1) return null;
    
    // In a real app, this would update the database
    // For the mock, we'll just return the updated event
    const updatedEvent = {
      ...mockEvents[eventIndex],
      ...eventData,
    };
    return updatedEvent;
  },

  // Delete an event
  deleteEvent: async (id: string): Promise<boolean> => {
    await delay(500);
    // In a real app, this would delete from the database
    // For the mock, we'll just return success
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
};
