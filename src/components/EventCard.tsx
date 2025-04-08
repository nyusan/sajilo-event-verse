
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";
import { Event } from "../types";
import { formatDate, getTimeRange } from "../utils/dateUtils";

interface EventCardProps {
  event: Event;
  compact?: boolean;
}

const EventCard = ({ event, compact = false }: EventCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/event/${event.id}`);
  };

  return (
    <Card className="event-card h-full overflow-hidden">
      <div className="relative overflow-hidden h-48">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500"
        />
        <Badge className="absolute top-2 right-2 bg-sajilo-primary">
          {event.category}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-1">{event.title}</h3>
        <div className="text-sm text-gray-500 space-y-2">
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-2" />
            <span>{formatDate(event.startDate)}</span>
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>
        {!compact && (
          <p className="mt-3 text-sm text-gray-600 line-clamp-2">
            {event.description}
          </p>
        )}
        {!compact && (
          <div className="mt-3 flex justify-between items-center">
            <div>
              <span className="text-sajilo-primary font-bold">
                Rs. {event.price}
              </span>
            </div>
            <div className="text-sm">{getTimeRange(event.startDate, event.endDate)}</div>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleClick}
          className="w-full"
          variant={compact ? "outline" : "default"}
        >
          {compact ? "View Details" : "Book Now"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EventCard;
