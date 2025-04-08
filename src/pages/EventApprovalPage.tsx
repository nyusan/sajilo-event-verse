
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ClipboardCheck, Search, SlidersHorizontal } from "lucide-react";
import { eventService } from "../services/eventService";
import { Event } from "../types";
import EventApprovalCard from "../components/EventApprovalCard";

const EventApprovalPage = () => {
  const [pendingEvents, setPendingEvents] = useState<Event[]>([]);
  const [approvedEvents, setApprovedEvents] = useState<Event[]>([]);
  const [rejectedEvents, setRejectedEvents] = useState<Event[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<{
    pending: Event[];
    approved: Event[];
    rejected: Event[];
  }>({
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
        const [pending, approved, rejected] = await Promise.all([
          eventService.getEventsByStatus("pending"),
          eventService.getEventsByStatus("approved"),
          eventService.getEventsByStatus("rejected"),
        ]);
        
        setPendingEvents(pending);
        setApprovedEvents(approved);
        setRejectedEvents(rejected);
        
        // Initialize filtered events
        setFilteredEvents({
          pending,
          approved,
          rejected
        });
      } catch (error) {
        console.error("Error fetching events:", error);
        toast.error("Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    // Apply filtering and sorting whenever searchQuery or sortBy changes
    const filterAndSortEvents = () => {
      // Filter function
      const filterBySearch = (events: Event[]) => {
        if (!searchQuery.trim()) return events;
        
        return events.filter(event => 
          event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.artistName?.toLowerCase().includes(searchQuery.toLowerCase())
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
      
      setFilteredEvents({
        pending: sortEvents(filterBySearch(pendingEvents)),
        approved: sortEvents(filterBySearch(approvedEvents)),
        rejected: sortEvents(filterBySearch(rejectedEvents))
      });
    };
    
    filterAndSortEvents();
  }, [searchQuery, sortBy, pendingEvents, approvedEvents, rejectedEvents]);

  const handleStatusUpdate = (updatedEvent: Event) => {
    // Remove from pending
    setPendingEvents(current => current.filter(e => e.id !== updatedEvent.id));
    
    // Add to appropriate list
    if (updatedEvent.status === "approved") {
      setApprovedEvents(current => [...current, updatedEvent]);
    } else if (updatedEvent.status === "rejected") {
      setRejectedEvents(current => [...current, updatedEvent]);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center mb-8">
        <ClipboardCheck className="h-8 w-8 mr-2 text-sajilo-primary" />
        <div>
          <h1 className="text-3xl font-bold">Event Approval</h1>
          <p className="text-gray-500">Review and manage event submissions</p>
        </div>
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

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pending" className="relative">
            Pending
            {filteredEvents.pending.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-sajilo-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {filteredEvents.pending.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>
        
        <TabsContent value="pending">
          {loading ? (
            <div className="space-y-4">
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
          ) : filteredEvents.pending.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.pending.map(event => (
                <EventApprovalCard 
                  key={event.id} 
                  event={event} 
                  onStatusUpdate={handleStatusUpdate}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No events matching your search" : "No pending events to review"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="approved">
          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="h-40 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          ) : filteredEvents.approved.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.approved.map(event => (
                <EventApprovalCard 
                  key={event.id} 
                  event={event} 
                  onStatusUpdate={() => {}}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No events matching your search" : "No approved events"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="rejected">
          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="h-40 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          ) : filteredEvents.rejected.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.rejected.map(event => (
                <EventApprovalCard 
                  key={event.id} 
                  event={event} 
                  onStatusUpdate={() => {}}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-gray-500">
                  {searchQuery ? "No events matching your search" : "No rejected events"}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EventApprovalPage;
