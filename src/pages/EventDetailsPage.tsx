
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Calendar, Clock, MapPin, User, Users, Ticket } from "lucide-react";
import { eventService } from "../services/eventService";
import { bookingService } from "../services/bookingService";
import { seatService } from "../services/seatService";
import { Event } from "../types";
import { useAuth } from "../contexts/AuthContext";
import { formatDateTime, getDateRange, getTimeRange } from "../utils/dateUtils";
import SeatLayout, { SeatType } from "../components/seating/SeatLayout";

const EventDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [numberOfSeats, setNumberOfSeats] = useState(1);
  const [isBooking, setIsBooking] = useState(false);
  const [hasSeatingLayout, setHasSeatingLayout] = useState(false);
  const [seats, setSeats] = useState<SeatType[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<SeatType[]>([]);
  const [loadingSeats, setLoadingSeats] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const eventData = await eventService.getEventById(id);
        setEvent(eventData);
        
        // Check if this event has a seating layout
        const hasLayout = await seatService.hasSeatingLayout(id);
        setHasSeatingLayout(hasLayout);
        
        if (hasLayout) {
          setLoadingSeats(true);
          const eventSeats = await seatService.getEventSeats(id);
          setSeats(eventSeats);
          setLoadingSeats(false);
        }
      } catch (error) {
        console.error("Error fetching event:", error);
        toast.error("Failed to load event details");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const handleSeatsSelected = (seats: SeatType[]) => {
    setSelectedSeats(seats);
    setNumberOfSeats(seats.length);
  };

  const handleBooking = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to book tickets");
      navigate("/login", { state: { from: `/event/${id}` } });
      return;
    }

    if (!event || !user) return;

    if (hasSeatingLayout) {
      // Handle seating layout booking
      if (selectedSeats.length === 0) {
        toast.error("Please select at least one seat");
        return;
      }
    } else {
      // Handle regular booking
      if (numberOfSeats > event.availableSeats) {
        toast.error(`Only ${event.availableSeats} seats available`);
        return;
      }
    }

    try {
      setIsBooking(true);
      
      let bookingData = {
        eventId: event.id,
        userId: user.id,
        numberOfSeats,
        totalPrice: hasSeatingLayout 
          ? seatService.calculateTotalPrice(selectedSeats)
          : event.price * numberOfSeats,
      };
      
      // Create booking
      const booking = await bookingService.createBooking(bookingData);
      
      // If using seat layout, book the specific seats
      if (hasSeatingLayout && selectedSeats.length > 0) {
        await seatService.bookSeats(event.id, selectedSeats.map(seat => seat.id));
      }

      toast.success("Booking successful!");
      
      // In a real app, we would redirect to a booking confirmation page
      // For now, we'll just navigate to the user profile
      navigate("/profile");
    } catch (error) {
      console.error("Error booking tickets:", error);
      toast.error("Failed to book tickets");
    } finally {
      setIsBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-pulse space-y-4 w-full max-w-3xl">
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h2 className="text-2xl font-bold mb-4">Event Not Found</h2>
        <p className="text-gray-500 mb-6">The event you're looking for doesn't exist or has been removed.</p>
        <Button onClick={() => navigate("/")}>Back to Home</Button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Event Details */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex justify-between items-start">
              <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
              <Badge className="bg-sajilo-primary">{event.category}</Badge>
            </div>
            <div className="flex items-center text-gray-500">
              <User className="h-4 w-4 mr-1" />
              <span>By {event.artistName}</span>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden h-80">
            <img
              src={event.imageUrl}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center mb-2 text-sajilo-primary">
                <Calendar className="h-5 w-5 mr-2" />
                <span className="font-semibold">Date</span>
              </div>
              <p>{getDateRange(event.startDate, event.endDate)}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center mb-2 text-sajilo-primary">
                <Clock className="h-5 w-5 mr-2" />
                <span className="font-semibold">Time</span>
              </div>
              <p>{getTimeRange(event.startDate, event.endDate)}</p>
            </div>

            <div className="bg-white rounded-lg shadow p-4">
              <div className="flex items-center mb-2 text-sajilo-primary">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="font-semibold">Location</span>
              </div>
              <p>{event.location}</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3">About This Event</h2>
            <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-3">Event Details</h2>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Users className="h-5 w-5 mr-2 mt-0.5 text-gray-500" />
                <span>
                  <strong>Available Seats:</strong> {event.availableSeats}
                </span>
              </li>
              <li className="flex items-start">
                <Calendar className="h-5 w-5 mr-2 mt-0.5 text-gray-500" />
                <span>
                  <strong>Start Time:</strong> {formatDateTime(event.startDate)}
                </span>
              </li>
              <li className="flex items-start">
                <Calendar className="h-5 w-5 mr-2 mt-0.5 text-gray-500" />
                <span>
                  <strong>End Time:</strong> {formatDateTime(event.endDate)}
                </span>
              </li>
            </ul>
          </div>
          
          {hasSeatingLayout && !loadingSeats && (
            <div>
              <h2 className="text-xl font-bold mb-3">Seating Layout</h2>
              <SeatLayout 
                seats={seats} 
                maxSelectableSeats={6} 
                onSeatsSelected={handleSeatsSelected}
              />
            </div>
          )}
        </div>

        {/* Booking Section */}
        <div>
          <Card className="sticky top-6">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Book Tickets</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-gray-500 mb-1">Price per ticket</p>
                  <p className="text-2xl font-bold text-sajilo-primary">Rs. {event.price}</p>
                </div>
                
                <Separator />
                
                {!hasSeatingLayout && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Number of Seats
                    </label>
                    <div className="flex items-center">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setNumberOfSeats(Math.max(1, numberOfSeats - 1))}
                        disabled={numberOfSeats <= 1}
                      >
                        -
                      </Button>
                      <Input
                        type="number"
                        min="1"
                        max={event.availableSeats}
                        value={numberOfSeats}
                        onChange={(e) => setNumberOfSeats(parseInt(e.target.value) || 1)}
                        className="w-16 mx-2 text-center"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setNumberOfSeats(Math.min(event.availableSeats, numberOfSeats + 1))}
                        disabled={numberOfSeats >= event.availableSeats}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                )}
                
                <Separator />
                
                <div>
                  {hasSeatingLayout ? (
                    <>
                      <div className="flex justify-between mb-1">
                        <span>Selected Seats</span>
                        <span>{selectedSeats.length}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>Rs. {seatService.calculateTotalPrice(selectedSeats)}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between mb-1">
                        <span>Tickets ({numberOfSeats})</span>
                        <span>Rs. {event.price * numberOfSeats}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>Rs. {event.price * numberOfSeats}</span>
                      </div>
                    </>
                  )}
                </div>
                
                <Button
                  className="w-full mt-4"
                  onClick={handleBooking}
                  disabled={
                    isBooking || 
                    event.availableSeats === 0 || 
                    (hasSeatingLayout && selectedSeats.length === 0)
                  }
                >
                  {isBooking ? "Processing..." : event.availableSeats === 0 ? "Sold Out" : "Book Now"}
                </Button>
                
                <div className="flex items-center justify-center text-sm text-gray-500">
                  <Ticket className="h-4 w-4 mr-1" />
                  <span>{event.availableSeats} seats left</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
