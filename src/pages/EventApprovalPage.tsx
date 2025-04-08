
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { ClipboardCheck } from "lucide-react";
import { eventService } from "../services/eventService";
import { Event } from "../types";
import EventApprovalCard from "../components/EventApprovalCard";

const EventApprovalPage = () => {
  const [pendingEvents, setPendingEvents] = useState<Event[]>([]);
  const [approvedEvents, setApprovedEvents] = useState<Event[]>([]);
  const [rejectedEvents, setRejectedEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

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
      } catch (error) {
        console.error("Error fetching events:", error);
        toast.error("Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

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

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList>
          <TabsTrigger value="pending" className="relative">
            Pending
            {pendingEvents.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-sajilo-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {pendingEvents.length}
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
          ) : pendingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingEvents.map(event => (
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
                <p className="text-gray-500">No pending events to review</p>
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
          ) : approvedEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {approvedEvents.map(event => (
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
                <p className="text-gray-500">No approved events</p>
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
          ) : rejectedEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rejectedEvents.map(event => (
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
                <p className="text-gray-500">No rejected events</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EventApprovalPage;
