
import { Movie, Event } from "../types";
import { eventService } from "./eventService";

// Mock delay for API calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock movie data from different providers
const mockMovies: Movie[] = [
  {
    id: "movie_1",
    title: "The Avengers: Endgame",
    description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more to undo Thanos' actions and restore order to the universe.",
    imageUrl: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=2944&h=1656&auto=format&fit=crop",
    duration: "3h 1m",
    genre: "Action, Adventure, Drama",
    releaseDate: "2023-04-26",
    language: "English",
    rating: "PG-13",
    hallId: "hall_1",
    hallName: "QFX Civil Mall",
    showTimes: ["10:00", "13:30", "17:00", "20:30"],
    basePrice: 350,
  },
  {
    id: "movie_2",
    title: "Joker",
    description: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime. This path brings him face-to-face with his alter-ego: the Joker.",
    imageUrl: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2940&h=1655&auto=format&fit=crop",
    duration: "2h 2m",
    genre: "Crime, Drama, Thriller",
    releaseDate: "2023-10-04",
    language: "English",
    rating: "R",
    hallId: "hall_2",
    hallName: "Big Movies Kathmandu",
    showTimes: ["11:00", "14:30", "18:00", "21:30"],
    basePrice: 300,
  },
  {
    id: "movie_3",
    title: "Parasite",
    description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    imageUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2940&h=1658&auto=format&fit=crop",
    duration: "2h 12m",
    genre: "Comedy, Drama, Thriller",
    releaseDate: "2023-11-08",
    language: "Korean",
    rating: "R",
    hallId: "hall_3",
    hallName: "Fcube Cinemas",
    showTimes: ["10:30", "14:00", "17:30", "21:00"],
    basePrice: 280,
  },
  {
    id: "movie_4",
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2940&h=1656&auto=format&fit=crop",
    duration: "2h 28m",
    genre: "Action, Adventure, Sci-Fi",
    releaseDate: "2023-07-16",
    language: "English",
    rating: "PG-13",
    hallId: "hall_1",
    hallName: "QFX Civil Mall",
    showTimes: ["09:30", "13:00", "16:30", "20:00"],
    basePrice: 350,
  },
  {
    id: "movie_5",
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    imageUrl: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=2874&h=1624&auto=format&fit=crop",
    duration: "2h 32m",
    genre: "Action, Crime, Drama",
    releaseDate: "2023-07-18",
    language: "English",
    rating: "PG-13",
    hallId: "hall_2",
    hallName: "Big Movies Kathmandu",
    showTimes: ["10:15", "13:45", "17:15", "20:45"],
    basePrice: 300,
  }
];

// Calculate surcharge (2%)
const calculateSurcharge = (basePrice: number): number => {
  return basePrice * 0.02;
};

// Calculate total price with surcharge
const calculateTotalPrice = (basePrice: number): number => {
  return basePrice + calculateSurcharge(basePrice);
};

export const movieService = {
  // Get all movies
  getAllMovies: async (): Promise<Movie[]> => {
    await delay(500);
    return [...mockMovies];
  },
  
  // Get movie by ID
  getMovieById: async (id: string): Promise<Movie | null> => {
    await delay(300);
    const movie = mockMovies.find(m => m.id === id);
    return movie || null;
  },
  
  // Convert movie to event format (for integration with existing booking system)
  convertMovieToEvent: async (movie: Movie, showTime: string): Promise<Event> => {
    // Calculate show date (mock: set to today + showTime)
    const showDate = new Date();
    const [hours, minutes] = showTime.split(':').map(Number);
    showDate.setHours(hours, minutes, 0, 0);
    
    // Calculate end time (add movie duration)
    const endDate = new Date(showDate);
    const durationMatch = movie.duration.match(/(\d+)h\s*(\d*)m?/);
    if (durationMatch) {
      const hours = parseInt(durationMatch[1]) || 0;
      const minutes = parseInt(durationMatch[2]) || 0;
      endDate.setHours(endDate.getHours() + hours, endDate.getMinutes() + minutes);
    } else {
      // Default duration if parsing fails
      endDate.setHours(endDate.getHours() + 2);
    }
    
    // Apply 2% surcharge to the base price
    const totalPrice = calculateTotalPrice(movie.basePrice);
    
    return {
      id: `movie_event_${movie.id}_${showTime.replace(':', '')}`,
      title: movie.title,
      description: `${movie.description}\n\nDuration: ${movie.duration}\nLanguage: ${movie.language}\nRating: ${movie.rating}`,
      imageUrl: movie.imageUrl,
      startDate: showDate.toISOString(),
      endDate: endDate.toISOString(),
      location: movie.hallName,
      availableSeats: 100, // Mock value, would come from the hall's configuration
      price: totalPrice,
      artistId: "system", // Special ID for system-generated events
      artistName: movie.hallName,
      category: "Movie",
      createdAt: new Date().toISOString(),
      status: "approved",
      createdBy: "admin",
      isMovieEvent: true,
      hallId: movie.hallId,
      hallName: movie.hallName,
    };
  },
  
  // Get movie events (in event format for the booking system)
  getMovieEvents: async (): Promise<Event[]> => {
    await delay(700);
    
    const movieEvents: Event[] = [];
    
    // Convert each movie and each showtime to an event
    for (const movie of mockMovies) {
      for (const showTime of movie.showTimes) {
        const event = await movieService.convertMovieToEvent(movie, showTime);
        movieEvents.push(event);
      }
    }
    
    return movieEvents;
  },
  
  // Get total price with breakdown
  getMoviePriceDetails: (basePrice: number): { basePrice: number; surcharge: number; totalPrice: number } => {
    const surcharge = calculateSurcharge(basePrice);
    const totalPrice = basePrice + surcharge;
    
    return {
      basePrice,
      surcharge,
      totalPrice,
    };
  },
};
