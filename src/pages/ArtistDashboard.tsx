
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { CalendarClock, MapPin, Plus, Users } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { eventService } from "../services/eventService";
import { Event } from "../types";
import { formatDate, getTimeRange } from "../utils/dateUtils";

const ArtistDashboard = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArtistEvents = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        // In a real app, we'd fetch events by artist ID
        // For mock data, we'll filter client-side
        const allEvents = await eventService.getAllEvents();
        // Filter events for the current artist
        const artistEvents = allEvents.filter(event => event.artistId === user.id);
        setEvents(artistEvents);
      } catch (error) {
        console.error("Error fetching events:", error);
        toast.error("Failed to load your events");
      } finally {
        setLoading(false);
      }
    };

    fetchArtistEvents();
  }, [user]);

  const handleCreateEvent = () => {
    navigate("/artist/create-event");
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Artist Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Manage your events and view performance
          </p>
        </div>
        <Button 
          onClick={handleCreateEvent}
          className="mt-4 md:mt-0"
        >
          <Plus className="mr-2 h-4 w-4" /> Create New Event
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-sajilo-primary/10 p-3 rounded-full">
                <CalendarClock className="h-6 w-6 text-sajilo-primary" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Active Events</p>
                <p className="text-2xl font-bold">{events.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-sajilo-accent/10 p-3 rounded-full">
                <Users className="h-6 w-6 text-sajilo-accent" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Capacity</p>
                <p className="text-2xl font-bold">
                  {events.reduce((sum, event) => sum + event.availableSeats, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 p-3 rounded-full">
                <div className="h-6 w-6 text-green-600">₹</div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold">
                  {/* Mock revenue calculation */}
                  Rs. {events.reduce((sum, event) => sum + (event.price * Math.floor(event.availableSeats * 0.2)), 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Your Events</h2>
        
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-4 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : events.length > 0 ? (
          <div className="space-y-4">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => navigate(`/event/${event.id}`)}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-48 h-32 md:h-auto">
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex-1">
                    <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                    <div className="space-y-1 text-sm text-gray-500">
                      <div className="flex items-center">
                        <CalendarClock className="h-4 w-4 mr-2" />
                        <span>{formatDate(event.startDate)} • {getTimeRange(event.startDate, event.endDate)}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        <span>{event.availableSeats} seats available</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 flex flex-row md:flex-col justify-between items-end bg-gray-50">
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Price</div>
                      <div className="font-bold text-sajilo-primary">Rs. {event.price}</div>
                    </div>
                    <Button size="sm" variant="outline">
                      Manage
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500 mb-4">You haven't created any events yet.</p>
            <Button onClick={handleCreateEvent}>
              <Plus className="mr-2 h-4 w-4" /> Create Your First Event
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtistDashboard;
