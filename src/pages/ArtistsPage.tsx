
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, Music, Calendar } from "lucide-react";
import { Artist } from "../types";
import { artistService } from "../services/artistService";
import { Link } from "react-router-dom";

const ArtistsPage = () => {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [filteredArtists, setFilteredArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        setLoading(true);
        const data = await artistService.getAllArtists();
        setArtists(data);
        setFilteredArtists(data);
      } catch (error) {
        console.error("Error fetching artists:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArtists();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query) {
      const searchTerm = query.toLowerCase();
      const filtered = artists.filter(
        artist =>
          artist.name.toLowerCase().includes(searchTerm) ||
          artist.genre.toLowerCase().includes(searchTerm) ||
          artist.bio.toLowerCase().includes(searchTerm)
      );
      setFilteredArtists(filtered);
    } else {
      setFilteredArtists(artists);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Featured Artists</h1>
      
      <Card className="mb-8">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search artists by name or genre..."
              value={searchQuery}
              onChange={handleSearch}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="rounded-full bg-gray-300 h-16 w-16"></div>
                  <div className="space-y-2">
                    <div className="h-5 bg-gray-300 rounded w-24"></div>
                    <div className="h-4 bg-gray-300 rounded w-16"></div>
                  </div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {filteredArtists.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArtists.map((artist) => (
                <Link 
                  to={`/artist/${artist.id}`} 
                  key={artist.id}
                  className="hover:shadow-lg transition-shadow duration-300"
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src={artist.imageUrl} alt={artist.name} />
                          <AvatarFallback>{getInitials(artist.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold">{artist.name}</h3>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Music className="h-3 w-3" />
                            {artist.genre}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm line-clamp-3 mb-3">{artist.bio}</p>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Joined {new Date(artist.createdAt).toLocaleDateString()}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold mb-2">No artists found</h3>
              <p className="text-gray-500">
                Try adjusting your search criteria.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ArtistsPage;
