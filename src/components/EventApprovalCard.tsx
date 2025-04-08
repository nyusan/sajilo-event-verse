
import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from 'sonner';
import { CalendarClock, MapPin, Users, Check, X } from 'lucide-react';
import { Event } from '../types';
import { eventService } from '../services/eventService';
import { formatDate, getTimeRange } from '../utils/dateUtils';

interface EventApprovalCardProps {
  event: Event;
  onStatusUpdate: (event: Event) => void;
}

const EventApprovalCard: React.FC<EventApprovalCardProps> = ({ event, onStatusUpdate }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleApprove = async () => {
    try {
      setIsUpdating(true);
      const updatedEvent = await eventService.updateEventStatus(event.id, "approved");
      if (updatedEvent) {
        toast.success("Event approved successfully");
        onStatusUpdate(updatedEvent);
      }
    } catch (error) {
      console.error("Error approving event:", error);
      toast.error("Failed to approve event");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleReject = async () => {
    try {
      setIsUpdating(true);
      const updatedEvent = await eventService.updateEventStatus(event.id, "rejected");
      if (updatedEvent) {
        toast.success("Event rejected");
        onStatusUpdate(updatedEvent);
      }
    } catch (error) {
      console.error("Error rejecting event:", error);
      toast.error("Failed to reject event");
    } finally {
      setIsUpdating(false);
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

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{event.title}</CardTitle>
          {getStatusBadge(event.status)}
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <div className="space-y-2 text-sm">
          <div className="flex items-center text-gray-500">
            <CalendarClock className="h-4 w-4 mr-2" />
            <span>{formatDate(event.startDate)} • {getTimeRange(event.startDate, event.endDate)}</span>
          </div>
          <div className="flex items-center text-gray-500">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center text-gray-500">
            <Users className="h-4 w-4 mr-2" />
            <span>{event.availableSeats} seats</span>
          </div>
        </div>
        
        <Separator className="my-3" />
        
        <div className="grid grid-cols-2 text-sm">
          <div>
            <div className="text-gray-500">Price</div>
            <div className="font-semibold">Rs. {event.price}</div>
          </div>
          <div>
            <div className="text-gray-500">Created By</div>
            <div className="font-semibold">{event.createdBy === "artist" ? event.artistName : event.createdBy}</div>
          </div>
        </div>
      </CardContent>
      {event.status === "pending" && (
        <CardFooter className="pt-2">
          <div className="flex space-x-2 w-full">
            <Button 
              variant="outline" 
              className="flex-1" 
              onClick={handleReject}
              disabled={isUpdating}
            >
              <X className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button 
              className="flex-1" 
              onClick={handleApprove}
              disabled={isUpdating}
            >
              <Check className="mr-2 h-4 w-4" />
              Approve
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default EventApprovalCard;
