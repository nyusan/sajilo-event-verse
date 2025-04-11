
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

const FaqPage = () => {
  return (
    <div className="container mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Find answers to common questions about SajiloBooking
        </p>
      </div>
      
      <div className="max-w-3xl mx-auto">
        <Card className="mb-8">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">General Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What is SajiloBooking?</AccordionTrigger>
                <AccordionContent>
                  SajiloBooking is Nepal's premier event ticketing platform that connects event organizers, 
                  artists, and venues with audiences. We provide a seamless booking experience for concerts, 
                  movies, sports events, and more.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger>How do I create an account?</AccordionTrigger>
                <AccordionContent>
                  You can create an account by clicking on the "Sign Up" button in the top right corner 
                  of the website. You'll need to provide your name, email, and create a password. 
                  You can also sign up using your social media accounts for quicker access.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger>Is my payment information secure?</AccordionTrigger>
                <AccordionContent>
                  Yes, all payment information is processed through secure payment gateways. We use 
                  industry-standard encryption to protect your data and never store your complete 
                  payment information on our servers.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </Card>
        
        <Card className="mb-8">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Booking Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How do I book tickets?</AccordionTrigger>
                <AccordionContent>
                  To book tickets, browse or search for the event you're interested in, select the number 
                  of tickets you want, and proceed to checkout. You can pay using eSewa, Khalti, or other 
                  available payment methods. After payment, you'll receive your e-tickets via email.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger>Can I select specific seats?</AccordionTrigger>
                <AccordionContent>
                  Yes, for events with assigned seating, you can view the seating layout and select your 
                  preferred seats. The system will show you which seats are available and their corresponding prices.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger>What is your refund policy?</AccordionTrigger>
                <AccordionContent>
                  Refund policies vary by event. Generally, tickets can be refunded if requested at least 
                  48 hours before the event. Some events may have no-refund policies, which will be clearly 
                  stated during the booking process. Always check the specific event terms before purchasing.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4">
                <AccordionTrigger>How do I get my tickets?</AccordionTrigger>
                <AccordionContent>
                  After completing your purchase, e-tickets will be sent to your email. You can also access 
                  your tickets in the "My Bookings" section of your account. Each ticket includes a unique 
                  QR code that will be scanned at the venue entrance.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </Card>
        
        <Card className="mb-8">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Artist and Event Management</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How do I register as an artist?</AccordionTrigger>
                <AccordionContent>
                  To register as an artist, create a regular account first. Then, contact our support team 
                  through the "Contact Us" page to request an artist account. You'll need to provide some 
                  verification information. Once approved, you'll gain access to artist-specific features.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2">
                <AccordionTrigger>How do I create and publish an event?</AccordionTrigger>
                <AccordionContent>
                  As a registered artist, you can create events from your dashboard. Fill in the event details, 
                  upload images, set ticket prices, and choose venue information. Your event will be reviewed 
                  by our team and published after approval, usually within 24 hours.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3">
                <AccordionTrigger>What fees does SajiloBooking charge?</AccordionTrigger>
                <AccordionContent>
                  SajiloBooking charges a small service fee for each ticket sold through our platform. 
                  For standard events, the fee is 5% of the ticket price. For movies, there's a 2% surcharge. 
                  These fees help us maintain the platform and provide customer support.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FaqPage;
