
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Ticket, Users, Calendar, MapPin, Clock, Shield, Phone, Mail } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="container mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About SajiloBooking</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Nepal's premier platform for discovering and booking events and experiences.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Founded in 2023 by P.D. Technology, SajiloBooking was created to solve the challenges 
            faced by event organizers and attendees in Nepal. Our platform bridges the gap between artists, 
            venue owners, and audiences, making event discovery and ticket booking seamless and efficient.
          </p>
          <p className="text-gray-700">
            Today, SajiloBooking has grown to become Nepal's leading event management and ticket 
            booking platform, serving thousands of users across the country. We continue to innovate 
            and improve our services to provide the best experience for all our stakeholders.
          </p>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            To create a vibrant ecosystem where artists, venues, and audiences connect effortlessly, 
            fostering a thriving cultural and entertainment scene in Nepal.
          </p>
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-700">
            To be the most trusted platform for event discovery and booking in Nepal, known for our 
            reliability, user-friendly experience, and innovative approach to connecting people with experiences they love.
          </p>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-6 text-center">What We Offer</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <Card>
          <CardContent className="p-6">
            <Ticket className="h-10 w-10 text-sajilo-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Easy Ticket Booking</h3>
            <p className="text-gray-600">
              Book tickets for your favorite events with just a few clicks. Receive digital tickets 
              instantly with secure QR codes for verification.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <Users className="h-10 w-10 text-sajilo-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Artist Platform</h3>
            <p className="text-gray-600">
              We provide artists with tools to create, manage, and promote their events. Track sales, 
              engage with fans, and grow your audience.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <Calendar className="h-10 w-10 text-sajilo-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Event Discovery</h3>
            <p className="text-gray-600">
              Discover upcoming events across Nepal based on your location, interests, and preferences. 
              Never miss out on your favorite activities.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <MapPin className="h-10 w-10 text-sajilo-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Venue Management</h3>
            <p className="text-gray-600">
              Find the perfect venue for your event or manage your venue's calendar and bookings 
              through our intuitive platform.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <Clock className="h-10 w-10 text-sajilo-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Real-time Updates</h3>
            <p className="text-gray-600">
              Get instant notifications about event changes, reminders, and special offers. 
              Stay informed about the events you care about.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <Shield className="h-10 w-10 text-sajilo-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Secure Payments</h3>
            <p className="text-gray-600">
              Pay with confidence using our secure payment gateway that supports multiple 
              payment methods, including eSewa and Khalti.
            </p>
          </CardContent>
        </Card>
      </div>
      
      <Separator className="my-12" />
      
      <div className="text-center mb-10">
        <h2 className="text-2xl font-bold mb-2">Contact Us</h2>
        <p className="text-gray-600">Have questions or need support? Reach out to our team.</p>
      </div>
      
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
        <Card className="w-full md:w-auto">
          <CardContent className="p-6 flex items-center">
            <Phone className="h-6 w-6 text-sajilo-primary mr-4" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-gray-600">+977 9812345678</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="w-full md:w-auto">
          <CardContent className="p-6 flex items-center">
            <Mail className="h-6 w-6 text-sajilo-primary mr-4" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-gray-600">info@sajilo.com</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AboutPage;
