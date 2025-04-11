
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Table, TableBody, TableCell, TableHead, 
  TableHeader, TableRow 
} from "@/components/ui/table";
import { 
  Select, SelectContent, SelectItem, 
  SelectTrigger, SelectValue 
} from "@/components/ui/select";
import { toast } from "sonner";
import { 
  CalendarClock, Download, Search, FileText, 
  CheckCircle, XCircle, Eye
} from "lucide-react";
import { Booking, Event } from "../types";
import { bookingService } from "../services/bookingService";
import { eventService } from "../services/eventService";
import { useAuth } from "../contexts/AuthContext";
import { formatDate } from "../utils/dateUtils";

const ArtistBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        // First, get all events by the artist
        const artistEvents = await eventService.getEventsByArtist(user.id);
        setEvents(artistEvents);
        
        // Then get all bookings
        const allBookings = await bookingService.getAllBookings();
        
        // Filter bookings for the artist's events
        const artistEventIds = artistEvents.map(event => event.id);
        const artistBookings = allBookings.filter(
          booking => artistEventIds.includes(booking.eventId)
        );
        
        setBookings(artistBookings);
      } catch (error) {
        console.error("Error fetching bookings:", error);
        toast.error("Failed to load booking data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleVerifyTicket = async (bookingId: string) => {
    try {
      const booking = bookings.find(b => b.id === bookingId);
      if (!booking) {
        toast.error("Booking not found");
        return;
      }
      
      const result = await bookingService.verifyTicket(booking.verificationCode);
      
      if (result.success) {
        toast.success("Ticket verified successfully");
        // Update the booking in the local state
        setBookings(prevBookings => 
          prevBookings.map(b => 
            b.id === bookingId 
              ? { ...b, isVerified: true, verifiedAt: new Date().toISOString() } 
              : b
          )
        );
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error verifying ticket:", error);
      toast.error("Failed to verify ticket");
    }
  };

  const handleViewBookingDetails = (bookingId: string) => {
    // In a real app, this would open a modal or navigate to a details page
    toast.info("Viewing booking details functionality coming soon!");
  };

  const handleExportToCSV = () => {
    // In a real app, this would generate and download a CSV file
    toast.info("Export to CSV functionality coming soon!");
  };

  const getEventTitle = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    return event ? event.title : "Unknown Event";
  };

  // Filter bookings based on search term and status
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      getEventTitle(booking.eventId).toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.verificationCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      statusFilter === "all" ||
      (statusFilter === "verified" && booking.isVerified) ||
      (statusFilter === "unverified" && !booking.isVerified) ||
      (statusFilter === "confirmed" && booking.status === "confirmed") ||
      (statusFilter === "cancelled" && booking.status === "cancelled");
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container mx-auto py-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Booking Management</h1>
          <p className="text-gray-500 mt-1">
            View and manage bookings for your events
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <Button onClick={handleExportToCSV} className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export to CSV
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="p-4 border-b">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  type="search"
                  placeholder="Search bookings..."
                  className="pl-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Bookings</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="unverified">Not Verified</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Booking Date</TableHead>
                <TableHead>Seats</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-10">
                    <div className="flex justify-center">
                      <div className="animate-spin h-6 w-6 border-2 border-sajilo-primary border-t-transparent rounded-full"></div>
                    </div>
                    <div className="mt-2 text-sm text-gray-500">Loading bookings...</div>
                  </TableCell>
                </TableRow>
              ) : filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">
                      {booking.id.substring(0, 8)}...
                    </TableCell>
                    <TableCell>{getEventTitle(booking.eventId)}</TableCell>
                    <TableCell>{formatDate(booking.bookingDate)}</TableCell>
                    <TableCell>{booking.numberOfSeats}</TableCell>
                    <TableCell>Rs. {booking.totalPrice}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      {booking.isVerified ? (
                        <div className="flex items-center">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                          <span className="text-xs">
                            {booking.verifiedAt ? formatDate(booking.verifiedAt) : "Yes"}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <XCircle className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-xs">No</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewBookingDetails(booking.id)}
                          title="View Details"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        {!booking.isVerified && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleVerifyTicket(booking.id)}
                            title="Verify Ticket"
                            className="text-green-600"
                          >
                            <FileText className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-10">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <CalendarClock className="h-10 w-10 mb-2 text-gray-400" />
                      <h3 className="text-lg font-medium">No bookings found</h3>
                      <p className="text-sm">
                        {searchTerm || statusFilter !== "all"
                          ? "Try changing your filters"
                          : "Bookings for your events will appear here"}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default ArtistBookingsPage;
