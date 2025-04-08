
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Calendar, FilePlus, Search, SlidersHorizontal, Trash, Edit, Eye } from "lucide-react";
import { eventService } from "../services/eventService";
import { useAuth } from "../contexts/AuthContext";
import { Event } from "../types";
import { formatDate, getTimeRange } from "../utils/dateUtils";

const ArtistEvents = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<{
    all: Event[];
    pending: Event[];
    approved: Event[];
    rejected: Event[];
  }>({
    all: [],
    pending: [],
    approved: [],
    rejected: [],
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        if (user?.id) {
          const artistEvents = await eventService.getEventsByArtist(user.id);
          setEvents(artistEvents);
          
          // Initialize filtered events
          const pending = artistEvents.filter(e => e.status === "pending");
          const approved = artistEvents.filter(e => e.status === "approved");
          const rejected = artistEvents.filter(e => e.status === "rejected");
          
          setFilteredEvents({
            all: artistEvents,
            pending,
            approved,
            rejected
          });
        }
      } catch (error) {
        console.error("Error fetching artist events:", error);
        toast.error("Failed to load your events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [user?.id]);

  useEffect(() => {
    // Apply filtering and sorting whenever searchQuery or sortBy changes
    const filterAndSortEvents = () => {
      // Filter function
      const filterBySearch = (events: Event[]) => {
        if (!searchQuery.trim()) return events;
        
        return events.filter(event => 
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.location.toLowerCase().includes(searchQuery.toLowerCase())
        );
      };
      
      // Sort function
      const sortEvents = (events: Event[]) => {
        return [...events].sort((a, b) => {
          switch (sortBy) {
            case "date-desc":
              return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
            case "date-asc":
              return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
            case "title-asc":
              return a.title.localeCompare(b.title);
            case "title-desc":
              return b.title.localeCompare(a.title);
            case "price-asc":
              return a.price - b.price;
            case "price-desc":
              return b.price - a.price;
            default:
              return 0;
          }
        });
      };
      
      const allFiltered = sortEvents(filterBySearch(events));
      
      setFilteredEvents({
        all: allFiltered,
        pending: allFiltered.filter(e => e.status === "pending"),
        approved: allFiltered.filter(e => e.status === "approved"),
        rejected: allFiltered.filter(e => e.status === "rejected")
      });
    };
    
    filterAndSortEvents();
  }, [searchQuery, sortBy, events]);

  const handleDeleteEvent = async (eventId: string) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await eventService.deleteEvent(eventId);
        toast.success("Event deleted successfully");
        
        // Update the events list
        setEvents(prev => prev.filter(e => e.id !== eventId));
      } catch (error) {
        console.error("Error deleting event:", error);
        toast.error("Failed to delete event");
      }
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-500">Approved</Badge>;
      case "pending":
        return <Badge variant="outline" className="text-yellow-600 border-yellow-600">Pending Approval</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      case "draft":
        return <Badge variant="secondary">Draft</Badge>;
      default:
        return null;
    }
  };

  const renderEventCard = (event: Event) => (
    <Card key={event.id} className="h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{event.title}</CardTitle>
          {getStatusBadge(event.status)}
        </div>
      </CardHeader>
      <CardContent className="pb-2 flex-grow">
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-gray-500">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{formatDate(event.startDate)} • {getTimeRange(event.startDate, event.endDate)}</span>
          </div>
          <p className="text-gray-700 line-clamp-2">{event.description}</p>
          <div className="mt-2 text-sm">
            <div className="flex justify-between">
              <span className="font-semibold">Price:</span>
              <span>Rs. {event.price}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Capacity:</span>
              <span>{event.availableSeats} seats</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-2 flex justify-between">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => navigate(`/event/${event.id}`)}
        >
          <Eye className="h-4 w-4 mr-1" />
          View
        </Button>
        
        <div className="flex gap-2">
          {/* Only allow edit for pending or draft events */}
          {(event.status === "pending" || event.status === "draft") && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate(`/artist/edit-event/${event.id}`)}
            >
              <Edit className="h-4 w-4 mr-1" />
              Edit
            </Button>
          )}
          
          <Button 
            variant="outline" 
            size="sm"
            className="text-red-500 hover:bg-red-50 hover:text-red-600 border-red-200"
            onClick={() => handleDeleteEvent(event.id)}
          >
            <Trash className="h-4 w-4 mr-1" />
            Delete
          </Button>
        </div>
      </CardFooter>
    </Card>
  );

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Events</h1>
          <p className="text-gray-500">Manage your performance events</p>
        </div>
        <Button onClick={() => navigate("/artist/create-event")}>
          <FilePlus className="mr-2 h-4 w-4" />
          Create New Event
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
        <div className="relative w-full sm:w-auto flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            placeholder="Search events..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <SlidersHorizontal className="h-4 w-4 text-gray-500" />
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-desc">Newest First</SelectItem>
              <SelectItem value="date-asc">Oldest First</SelectItem>
              <SelectItem value="title-asc">Title (A-Z)</SelectItem>
              <SelectItem value="title-desc">Title (Z-A)</SelectItem>
              <SelectItem value="price-asc">Price (Low to High)</SelectItem>
              <SelectItem value="price-desc">Price (High to Low)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all" className="relative">
            All Events
            {filteredEvents.all.length > 0 && (
              <span className="ml-2 bg-gray-200 text-gray-800 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {filteredEvents.all.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="pending" className="relative">
            Pending
            {filteredEvents.pending.length > 0 && (
              <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {filteredEvents.pending.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved" className="relative">
            Approved
            {filteredEvents.approved.length > 0 && (
              <span className="ml-2 bg-green-100 text-green-800 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {filteredEvents.approved.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="rejected" className="relative">
            Rejected
            {filteredEvents.rejected.length > 0 && (
              <span className="ml-2 bg-red-100 text-red-800 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {filteredEvents.rejected.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>
        
        {/* All Events Tab */}
        <TabsContent value="all">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                    <div className="h-10 bg-gray-200 rounded mt-4"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredEvents.all.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.all.map(renderEventCard)}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No events matching your search" : "You haven't created any events yet"}
                </p>
                <Button className="mt-4" onClick={() => navigate("/artist/create-event")}>
                  Create Your First Event
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        {/* Pending Tab */}
        <TabsContent value="pending">
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredEvents.pending.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.pending.map(renderEventCard)}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No pending events matching your search" : "No pending events"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        {/* Approved Tab */}
        <TabsContent value="approved">
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredEvents.approved.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.approved.map(renderEventCard)}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No approved events matching your search" : "No approved events"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        {/* Rejected Tab */}
        <TabsContent value="rejected">
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredEvents.rejected.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.rejected.map(renderEventCard)}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No rejected events matching your search" : "No rejected events"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ArtistEvents;
