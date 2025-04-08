
import { Artist } from "../types";
import { mockArtists } from "./mockData";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const artistService = {
  // Get all artists
  getAllArtists: async (): Promise<Artist[]> => {
    await delay(500);
    return [...mockArtists];
  },

  // Get featured artists (random selection for demo)
  getFeaturedArtists: async (): Promise<Artist[]> => {
    await delay(300);
    // Get 3 random artists for featured section
    const shuffled = [...mockArtists].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  },

  // Get artist by ID
  getArtistById: async (id: string): Promise<Artist | null> => {
    await delay(300);
    const artist = mockArtists.find(a => a.id === id);
    return artist || null;
  },

  // Get artist by user ID
  getArtistByUserId: async (userId: string): Promise<Artist | null> => {
    await delay(300);
    const artist = mockArtists.find(a => a.userId === userId);
    return artist || null;
  },

  // Create a new artist (for admin)
  createArtist: async (artistData: Omit<Artist, "id" | "createdAt">): Promise<Artist> => {
    await delay(700);
    const newArtist: Artist = {
      ...artistData,
      id: `${mockArtists.length + 1}`,
      createdAt: new Date().toISOString(),
    };
    // In a real app, this would add to the database
    // For the mock, we'll just return the new artist
    return newArtist;
  },

  // Update artist details
  updateArtist: async (id: string, artistData: Partial<Artist>): Promise<Artist | null> => {
    await delay(600);
    const artistIndex = mockArtists.findIndex(a => a.id === id);
    if (artistIndex === -1) return null;
    
    // In a real app, this would update the database
    // For the mock, we'll just return the updated artist
    const updatedArtist = {
      ...mockArtists[artistIndex],
      ...artistData,
    };
    return updatedArtist;
  },

  // Delete an artist
  deleteArtist: async (id: string): Promise<boolean> => {
    await delay(500);
    // In a real app, this would delete from the database
    // For the mock, we'll just return success
    return true;
  },
};
