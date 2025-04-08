
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { CalendarClock, MapPin, Ticket, QrCode, Download } from 'lucide-react';
import { Booking, Event } from '../types';
import { formatDate, getTimeRange } from '../utils/dateUtils';

interface TicketDetailsProps {
  booking: Booking;
  event: Event;
}

const TicketDetails: React.FC<TicketDetailsProps> = ({ booking, event }) => {
  // Function to download QR code
  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = booking.qrCodeUrl;
    link.download = `ticket-${booking.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Get status badge
  const getStatusBadge = () => {
    switch (booking.status) {
      case "confirmed":
        return booking.isVerified 
          ? <Badge className="bg-green-500">Used</Badge>
          : <Badge className="bg-sajilo-primary">Confirmed</Badge>;
      case "pending":
        return <Badge variant="outline">Pending</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return null;
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-sajilo-primary/10 pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg flex items-center">
            <Ticket className="mr-2 h-5 w-5" />
            Ticket Details
          </CardTitle>
          {getStatusBadge()}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-4">
          <h3 className="font-bold text-xl mb-1">{event.title}</h3>
          <div className="text-sm text-gray-500 space-y-1">
            <div className="flex items-center">
              <CalendarClock className="h-4 w-4 mr-1" />
              {formatDate(event.startDate)} • {getTimeRange(event.startDate, event.endDate)}
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {event.location}
            </div>
          </div>
        </div>

        <Separator className="my-4" />
        
        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
          <div>
            <div className="text-gray-500">Booking ID</div>
            <div className="font-mono">{booking.id.substring(0, 8)}</div>
          </div>
          <div>
            <div className="text-gray-500">Booking Date</div>
            <div>{formatDate(booking.bookingDate)}</div>
          </div>
          <div>
            <div className="text-gray-500">Number of Seats</div>
            <div>{booking.numberOfSeats}</div>
          </div>
          <div>
            <div className="text-gray-500">Total Price</div>
            <div>Rs. {booking.totalPrice}</div>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-md text-center mb-4">
          <div className="mb-2 font-semibold flex items-center justify-center">
            <QrCode className="mr-2 h-4 w-4" />
            Verification Code: {booking.verificationCode}
          </div>
          <div className="flex justify-center mb-2">
            <img 
              src={booking.qrCodeUrl} 
              alt="QR Code" 
              className="h-40 w-40"
            />
          </div>
          <Button variant="outline" size="sm" onClick={handleDownloadQR}>
            <Download className="mr-2 h-4 w-4" />
            Download QR Code
          </Button>
        </div>
        
        <div className="text-xs text-gray-500 text-center">
          Please present this QR code or verification code at the event entrance.
          {booking.isVerified && (
            <div className="text-green-600 font-semibold mt-1">
              This ticket has been verified on {booking.verifiedAt ? formatDate(booking.verifiedAt) : "N/A"}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TicketDetails;
