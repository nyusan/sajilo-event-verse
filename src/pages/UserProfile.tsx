
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Calendar, MapPin, Ticket } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { bookingService } from "../services/bookingService";
import { eventService } from "../services/eventService";
import { Booking, Event } from "../types";
import { formatDate, getTimeRange } from "../utils/dateUtils";

const UserProfile = () => {
  const [bookings, setBookings] = useState<(Booking & { event?: Event })[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        // Get user's bookings
        const userBookings = await bookingService.getUserBookings(user.id);
        
        // Get event details for each booking
        const bookingsWithEvents = await Promise.all(
          userBookings.map(async (booking) => {
            const event = await eventService.getEventById(booking.eventId);
            return { ...booking, event };
          })
        );
        
        setBookings(bookingsWithEvents);
      } catch (error) {
        console.error("Error fetching bookings:", error);
        toast.error("Failed to load your bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const handleCancelBooking = async (bookingId: string) => {
    try {
      await bookingService.cancelBooking(bookingId);
      
      // Update bookings list
      setBookings(
        bookings.map((booking) =>
          booking.id === bookingId
            ? { ...booking, status: "cancelled" }
            : booking
        )
      );
      
      toast.success("Booking cancelled successfully");
    } catch (error) {
      console.error("Error cancelling booking:", error);
      toast.error("Failed to cancel booking");
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Profile Info */}
        <div className="w-full md:w-1/3">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col items-center">
                <Avatar className="h-24 w-24 mb-4">
                  <AvatarFallback className="text-2xl bg-sajilo-primary text-white">
                    {user?.name ? getInitials(user.name) : "U"}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{user?.name}</h2>
                <p className="text-gray-500">{user?.email}</p>
                <div className="mt-2 px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-700 capitalize">
                  {user?.role}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500">Joined</p>
                    <p className="font-medium">April 2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Bookings</p>
                    <p className="font-medium">{bookings.length}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => toast.info("Profile update coming soon!")}
                >
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings */}
        <div className="flex-1">
          <Tabs defaultValue="active" className="space-y-6">
            <TabsList>
              <TabsTrigger value="active">Active Bookings</TabsTrigger>
              <TabsTrigger value="past">Past Bookings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="active">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((_, i) => (
                    <Card key={i}>
                      <CardContent className="p-0">
                        <div className="animate-pulse p-6">
                          <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                          <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : bookings.filter(b => b.status === "confirmed").length > 0 ? (
                <div className="space-y-4">
                  {bookings
                    .filter(b => b.status === "confirmed")
                    .map((booking) => (
                      <Card key={booking.id}>
                        <CardContent className="p-0">
                          {booking.event ? (
                            <div className="flex flex-col sm:flex-row">
                              <div className="w-full sm:w-32 h-32">
                                <img
                                  src={booking.event.imageUrl}
                                  alt={booking.event.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="p-4 flex-1">
                                <h3 className="font-bold text-lg mb-2">{booking.event.title}</h3>
                                <div className="space-y-1 text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    <span>
                                      {formatDate(booking.event.startDate)} • {getTimeRange(booking.event.startDate, booking.event.endDate)}
                                    </span>
                                  </div>
                                  <div className="flex items-center">
                                    <MapPin className="h-4 w-4 mr-2" />
                                    <span>{booking.event.location}</span>
                                  </div>
                                  <div className="flex items-center">
                                    <Ticket className="h-4 w-4 mr-2" />
                                    <span>{booking.numberOfSeats} tickets</span>
                                  </div>
                                </div>
                              </div>
                              <div className="p-4 border-t sm:border-t-0 sm:border-l bg-gray-50 flex justify-between sm:flex-col sm:justify-center items-center sm:items-end">
                                <div className="text-center sm:text-right mb-0 sm:mb-4">
                                  <div className="text-sm text-gray-500">Total</div>
                                  <div className="font-bold">Rs. {booking.totalPrice}</div>
                                </div>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => handleCancelBooking(booking.id)}
                                >
                                  Cancel
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="p-4">
                              <p>Booking #{booking.id}</p>
                              <p className="text-sm text-gray-500">Event details not available</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-gray-500 mb-4">You don't have any active bookings.</p>
                    <Button onClick={() => window.location.href = "/"}>
                      Browse Events
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
            
            <TabsContent value="past">
              {loading ? (
                <div className="space-y-4">
                  {[1, 2].map((_, i) => (
                    <Card key={i}>
                      <CardContent className="p-0">
                        <div className="animate-pulse p-6">
                          <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                          <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : bookings.filter(b => b.status === "cancelled").length > 0 ? (
                <div className="space-y-4">
                  {bookings
                    .filter(b => b.status === "cancelled")
                    .map((booking) => (
                      <Card key={booking.id}>
                        <CardContent className="p-0">
                          {booking.event ? (
                            <div className="flex flex-col sm:flex-row">
                              <div className="w-full sm:w-32 h-32 opacity-50">
                                <img
                                  src={booking.event.imageUrl}
                                  alt={booking.event.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="p-4 flex-1">
                                <h3 className="font-bold text-lg mb-2">{booking.event.title}</h3>
                                <div className="space-y-1 text-sm text-gray-500">
                                  <div className="flex items-center">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    <span>
                                      {formatDate(booking.event.startDate)} • {getTimeRange(booking.event.startDate, booking.event.endDate)}
                                    </span>
                                  </div>
                                  <div className="flex items-center">
                                    <MapPin className="h-4 w-4 mr-2" />
                                    <span>{booking.event.location}</span>
                                  </div>
                                  <div className="flex items-center">
                                    <Ticket className="h-4 w-4 mr-2" />
                                    <span>{booking.numberOfSeats} tickets</span>
                                  </div>
                                </div>
                              </div>
                              <div className="p-4 border-t sm:border-t-0 sm:border-l bg-gray-50 text-center sm:text-right">
                                <div className="text-sm text-gray-500">Status</div>
                                <div className="font-medium text-red-500">Cancelled</div>
                              </div>
                            </div>
                          ) : (
                            <div className="p-4">
                              <p>Booking #{booking.id}</p>
                              <p className="text-sm text-gray-500">Event details not available</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-gray-500">You don't have any past bookings.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
