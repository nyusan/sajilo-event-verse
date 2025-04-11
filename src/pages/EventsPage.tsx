
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { eventService } from "../services/eventService";
import { Event } from "../types";
import EventCard from "../components/EventCard";
import { Search } from "lucide-react";

const EventsPage = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const publicEvents = await eventService.getPublicEvents();
        setEvents(publicEvents);
        setFilteredEvents(publicEvents);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    filterEvents(query, activeCategory);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    filterEvents(searchQuery, category);
  };

  const filterEvents = (query: string, category: string) => {
    let filtered = [...events];
    
    // Apply search filter
    if (query) {
      const searchTerm = query.toLowerCase();
      filtered = filtered.filter(
        event =>
          event.title.toLowerCase().includes(searchTerm) ||
          event.description.toLowerCase().includes(searchTerm) ||
          event.location.toLowerCase().includes(searchTerm) ||
          event.artistName.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply category filter
    if (category !== "all") {
      filtered = filtered.filter(event => event.category.toLowerCase() === category.toLowerCase());
    }
    
    setFilteredEvents(filtered);
  };

  const categories = ["all", "concert", "sports", "theatre", "conference", "exhibition", "movie"];

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Explore Events</h1>
      
      <Card className="mb-8">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search events by name, artist, or location..."
              value={searchQuery}
              onChange={handleSearch}
              className="pl-10"
            />
          </div>
          
          <Tabs defaultValue="all" className="mt-4">
            <TabsList className="grid grid-cols-3 md:grid-cols-7 gap-2">
              {categories.map((category) => (
                <TabsTrigger 
                  key={category}
                  value={category}
                  onClick={() => handleCategoryChange(category)}
                  className="capitalize"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>
      
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg h-48 mb-3"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-1"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold mb-2">No events found</h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search or filter criteria.
              </p>
              <Button onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
                setFilteredEvents(events);
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EventsPage;
