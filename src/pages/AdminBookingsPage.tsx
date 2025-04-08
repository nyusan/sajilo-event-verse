
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { TicketCheck, X, Check, Calendar } from "lucide-react";
import { Booking } from "../types";
import { bookingService } from "../services/bookingService";
import { formatDate } from "../utils/dateUtils";

const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, searchTerm, statusFilter]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      // In a real implementation, this would fetch from an API
      // For the mock, we'll create some sample bookings
      const mockBookings: Booking[] = [
        {
          id: "booking_1",
          eventId: "event_1",
          userId: "user_1",
          numberOfSeats: 2,
          totalPrice: 200,
          bookingDate: new Date().toISOString(),
          status: "confirmed",
          verificationCode: "ABC123",
          qrCodeUrl: "",
          isVerified: false,
        },
        {
          id: "booking_2",
          eventId: "event_2",
          userId: "user_2",
          numberOfSeats: 1,
          totalPrice: 100,
          bookingDate: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          status: "cancelled",
          verificationCode: "DEF456",
          qrCodeUrl: "",
          isVerified: false,
        },
        {
          id: "booking_3",
          eventId: "event_3",
          userId: "user_3",
          numberOfSeats: 3,
          totalPrice: 300,
          bookingDate: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
          status: "confirmed",
          verificationCode: "GHI789",
          qrCodeUrl: "",
          isVerified: true,
          verifiedAt: new Date().toISOString(),
        },
      ];

      setBookings(mockBookings);
      setFilteredBookings(mockBookings);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const filterBookings = () => {
    let filtered = [...bookings];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (booking) =>
          booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.verificationCode.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((booking) => booking.status === statusFilter);
    }

    setFilteredBookings(filtered);
  };

  const handleEditBooking = (booking: Booking) => {
    setSelectedBooking({...booking});
    setIsEditDialogOpen(true);
  };

  const handleSaveBooking = async () => {
    if (!selectedBooking) return;

    try {
      // In a real implementation, this would call an API
      const updatedBooking = await bookingService.updateBooking(
        selectedBooking.id,
        {
          status: selectedBooking.status,
          isVerified: selectedBooking.isVerified,
        }
      );

      // Update local state
      setBookings(bookings.map(b => b.id === updatedBooking.id ? updatedBooking : b));
      toast.success("Booking updated successfully");
      setIsEditDialogOpen(false);
    } catch (error) {
      console.error("Error updating booking:", error);
      toast.error("Failed to update booking");
    }
  };

  const handleCancelBooking = async (id: string) => {
    try {
      const success = await bookingService.cancelBooking(id);
      
      if (success) {
        // Update local state
        setBookings(bookings.map(b => b.id === id ? {...b, status: "cancelled"} : b));
        toast.success("Booking cancelled successfully");
      } else {
        toast.error("Failed to cancel booking");
      }
    } catch (error) {
      console.error("Error cancelling booking:", error);
      toast.error("Failed to cancel booking");
    }
  };

  const handleVerifyBooking = async (verificationCode: string) => {
    try {
      const result = await bookingService.verifyTicket(verificationCode);
      
      if (result.success) {
        // Update local state
        setBookings(bookings.map(b => b.id === result.booking?.id ? result.booking : b));
        toast.success("Booking verified successfully");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error verifying booking:", error);
      toast.error("Failed to verify booking");
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Booking Management</h1>
          <p className="text-gray-500 mt-1">
            View and manage all bookings
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Search by booking ID or verification code"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <Select
          value={statusFilter}
          onValueChange={setStatusFilter}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Event ID</TableHead>
                <TableHead>User ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Seats</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-4">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">{booking.id}</TableCell>
                    <TableCell>{booking.eventId}</TableCell>
                    <TableCell>{booking.userId}</TableCell>
                    <TableCell>{formatDate(booking.bookingDate)}</TableCell>
                    <TableCell>{booking.numberOfSeats}</TableCell>
                    <TableCell>Rs. {booking.totalPrice}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-800"
                            : booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      {booking.isVerified ? (
                        <Check className="text-green-500 h-5 w-5" />
                      ) : (
                        <X className="text-red-500 h-5 w-5" />
                      )}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditBooking(booking)}
                      >
                        Edit
                      </Button>
                      {booking.status === "confirmed" && !booking.isVerified && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleVerifyBooking(booking.verificationCode)}
                        >
                          Verify
                        </Button>
                      )}
                      {booking.status === "confirmed" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                          Cancel
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-4">
                    No bookings found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Booking</DialogTitle>
            <DialogDescription>
              Update the booking details below.
            </DialogDescription>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-4 gap-4 items-center">
                <span className="text-right font-medium">ID:</span>
                <span className="col-span-3">{selectedBooking.id}</span>
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <span className="text-right font-medium">Event:</span>
                <span className="col-span-3">{selectedBooking.eventId}</span>
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <span className="text-right font-medium">User:</span>
                <span className="col-span-3">{selectedBooking.userId}</span>
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <span className="text-right font-medium">Status:</span>
                <Select
                  value={selectedBooking.status}
                  onValueChange={(value) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      status: value as "confirmed" | "pending" | "cancelled",
                    })
                  }
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 gap-4 items-center">
                <span className="text-right font-medium">Verified:</span>
                <Select
                  value={selectedBooking.isVerified ? "yes" : "no"}
                  onValueChange={(value) =>
                    setSelectedBooking({
                      ...selectedBooking,
                      isVerified: value === "yes",
                    })
                  }
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Is verified?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveBooking}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminBookingsPage;
