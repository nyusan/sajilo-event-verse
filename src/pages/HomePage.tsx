
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Event } from "../types";
import { eventService } from "../services/eventService";
import { formatDate, getTimeRange } from "../utils/dateUtils";
import { MapPin, Calendar, Search } from "lucide-react";
import EventCard from "../components/EventCard";

const HomePage = () => {
  const [featuredEvents, setFeaturedEvents] = useState<Event[]>([]);
  const [allEvents, setAllEvents] = useState<Event[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const [featured, all] = await Promise.all([
          eventService.getFeaturedEvents(),
          eventService.getAllEvents(),
        ]);
        setFeaturedEvents(featured);
        setAllEvents(all);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we would filter events based on search query
    // For now, we'll just log it
    console.log("Searching for:", searchQuery);
  };

  const filteredEvents = searchQuery
    ? allEvents.filter(
        (event) =>
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allEvents;

  return (
    <div className="space-y-12 animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sajilo-secondary to-transparent opacity-75"></div>
        <img
          src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1920&q=80"
          alt="Events hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Find and Book Your <span className="text-sajilo-primary">Perfect Event</span>
          </h1>
          <p className="text-lg md:text-xl text-white max-w-lg mb-8">
            Discover amazing events, book tickets, and create unforgettable memories.
          </p>
          <form onSubmit={handleSearch} className="flex w-full max-w-lg gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search events, artists, or venues..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 bg-white/90 border-0"
              />
            </div>
            <Button type="submit" className="h-12">
              Search
            </Button>
          </form>
        </div>
      </section>

      {/* Featured Events Section */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Featured Events</h2>
          <Button variant="outline" onClick={() => navigate("/events")}>
            View All
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((_, i) => (
              <Card key={i} className="h-[350px] animate-pulse">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <div className="p-4 flex-1">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {["Music", "Comedy", "Dance", "Technology", "Food", "Art"].map((category) => (
            <div
              key={category}
              className="bg-white rounded-lg shadow-md p-6 text-center cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => navigate(`/category/${category.toLowerCase()}`)}
            >
              <h3 className="font-semibold text-lg">{category}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* All Events Section */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((_, i) => (
              <Card key={i} className="h-[350px] animate-pulse">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="h-40 bg-gray-200 rounded-t-lg"></div>
                  <div className="p-4 flex-1">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <>
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} compact />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-500">No events found matching your search.</p>
              </div>
            )}
          </>
        )}
      </section>

      {/* Call to Action Section */}
      <section className="bg-gradient-to-r from-sajilo-primary to-purple-400 rounded-xl p-8 md:p-12 text-white">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Are you an artist or event organizer?</h2>
            <p className="text-lg opacity-90">Join SajiloBooking and start selling tickets to your events today!</p>
          </div>
          <Button 
            variant="secondary" 
            size="lg" 
            onClick={() => navigate("/register")}
            className="mt-4 md:mt-0"
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
