
import { useState } from 'react';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { toast } from 'sonner';
import { Ticket, Check, X, QrCode, Calendar, MapPin, Users } from 'lucide-react';
import { bookingService } from '../services/bookingService';
import { eventService } from '../services/eventService';
import { Booking, Event } from '../types';
import { formatDate, getTimeRange } from '../utils/dateUtils';

const verificationSchema = z.object({
  verificationCode: z.string().min(1, "Verification code is required"),
});

type VerificationFormValues = z.infer<typeof verificationSchema>;

const TicketVerifier = () => {
  const [ticket, setTicket] = useState<Booking | null>(null);
  const [event, setEvent] = useState<Event | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const form = useForm<VerificationFormValues>({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      verificationCode: "",
    },
  });

  const onSubmit = async (data: VerificationFormValues) => {
    try {
      setVerifying(true);
      setVerificationResult(null);
      setTicket(null);
      setEvent(null);

      // Verify the ticket
      const result = await bookingService.verifyTicket(data.verificationCode);
      
      setVerificationResult({
        success: result.success,
        message: result.message,
      });

      if (result.success && result.booking) {
        setTicket(result.booking);
        
        // Get event details
        const eventData = await eventService.getEventById(result.booking.eventId);
        if (eventData) {
          setEvent(eventData);
        }
        
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Error verifying ticket:", error);
      toast.error("Failed to verify ticket");
      setVerificationResult({
        success: false,
        message: "An error occurred while verifying the ticket",
      });
    } finally {
      setVerifying(false);
    }
  };

  const handleScanAgain = () => {
    form.reset();
    setVerificationResult(null);
    setTicket(null);
    setEvent(null);
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Ticket className="mr-2 h-5 w-5" />
            Ticket Verification
          </CardTitle>
          <CardDescription>
            Verify tickets by entering the verification code
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="verificationCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Verification Code</FormLabel>
                    <div className="flex space-x-2">
                      <FormControl>
                        <Input 
                          placeholder="Enter code" 
                          {...field} 
                          disabled={verifying}
                        />
                      </FormControl>
                      <Button type="button" variant="outline" size="icon" disabled={verifying}>
                        <QrCode className="h-4 w-4" />
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button type="submit" className="w-full" disabled={verifying}>
                {verifying ? "Verifying..." : "Verify Ticket"}
              </Button>
            </form>
          </Form>
          
          {verificationResult && (
            <>
              <Separator className="my-4" />
              
              <Alert variant={verificationResult.success ? "default" : "destructive"}>
                {verificationResult.success ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <X className="h-4 w-4" />
                )}
                <AlertTitle>
                  {verificationResult.success ? "Verification Successful" : "Verification Failed"}
                </AlertTitle>
                <AlertDescription>{verificationResult.message}</AlertDescription>
              </Alert>
              
              {ticket && event && (
                <div className="mt-4 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg">{event.title}</h3>
                    <div className="text-sm text-gray-500 space-y-1 mt-1">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(event.startDate)} • {getTimeRange(event.startDate, event.endDate)}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-md">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-sm text-gray-500">Booking ID</div>
                        <div className="font-mono text-xs">{ticket.id}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-500">Seats</div>
                        <div className="font-medium text-right">{ticket.numberOfSeats}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <Button 
                variant="outline" 
                className="w-full mt-4" 
                onClick={handleScanAgain}
              >
                Scan Another Ticket
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TicketVerifier;
