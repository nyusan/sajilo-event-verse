
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { FileVideo, DollarSign, CalendarCheck, Film } from "lucide-react";
import { movieService } from "../services/movieService";
import { Movie as MovieType } from "../types";
import { formatDate } from "../utils/dateUtils";

const MoviesPage = () => {
  const [movies, setMovies] = useState<MovieType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedHall, setSelectedHall] = useState<string>("all");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const movieData = await movieService.getAllMovies();
        setMovies(movieData);
      } catch (error) {
        console.error("Error fetching movies:", error);
        toast.error("Failed to load movies");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Get unique halls for filtering
  const halls = movies.reduce((acc: {id: string, name: string}[], movie) => {
    if (!acc.some(hall => hall.id === movie.hallId)) {
      acc.push({ id: movie.hallId, name: movie.hallName });
    }
    return acc;
  }, []);

  // Filter movies by hall
  const filteredMovies = selectedHall === "all" 
    ? movies 
    : movies.filter(movie => movie.hallId === selectedHall);

  const handleBookTicket = (movie: MovieType, showTime: string) => {
    // Convert to event ID format
    const eventId = `movie_event_${movie.id}_${showTime.replace(':', '')}`;
    navigate(`/event/${eventId}`);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Movie Tickets</h1>
          <p className="text-gray-500 mt-1">
            Browse and book tickets for the latest movies
          </p>
        </div>
        
        <div className="mt-4 md:mt-0">
          <Select value={selectedHall} onValueChange={setSelectedHall}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select cinema" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cinemas</SelectItem>
              {halls.map(hall => (
                <SelectItem key={hall.id} value={hall.id}>
                  {hall.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((_, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="animate-pulse">
                <div className="h-64 bg-gray-200" />
                <CardContent className="p-4">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                  <div className="h-10 bg-gray-200 rounded mt-4" />
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      ) : filteredMovies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMovies.map(movie => (
            <Card key={movie.id} className="overflow-hidden">
              <div className="h-64 overflow-hidden">
                <img
                  src={movie.imageUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-bold">{movie.title}</h2>
                  <Badge variant="outline">{movie.rating}</Badge>
                </div>
                
                <div className="flex items-center gap-4 mb-2 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Film className="mr-1 h-4 w-4" />
                    {movie.duration}
                  </div>
                  <div>
                    <Badge variant="secondary">{movie.language}</Badge>
                  </div>
                </div>
                
                <p className="text-gray-700 text-sm line-clamp-2 mb-4">
                  {movie.description}
                </p>

                <div className="mb-2">
                  <div className="flex items-center mb-1">
                    <DollarSign className="mr-1 h-4 w-4 text-green-600" />
                    <div className="text-sm font-medium">
                      Rs. {movie.basePrice} <span className="text-xs text-gray-500">(+2% service charge)</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-3">
                    <CalendarCheck className="mr-1 h-4 w-4 text-sajilo-primary" />
                    <div className="text-sm">{formatDate(movie.releaseDate)}</div>
                  </div>
                </div>
                
                <div>
                  <div className="text-sm font-medium mb-2">Available Show Times:</div>
                  <div className="flex flex-wrap gap-2">
                    {movie.showTimes.map(time => (
                      <Button 
                        key={time} 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleBookTicket(movie, time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-gray-500 mb-4">No movies found for the selected cinema.</p>
          <Button onClick={() => setSelectedHall("all")}>
            View All Cinemas
          </Button>
        </Card>
      )}
    </div>
  );
};

export default MoviesPage;
