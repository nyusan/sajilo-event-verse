
import { Link } from "react-router-dom";
import { Ticket } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-sajilo-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Ticket className="h-6 w-6 text-sajilo-primary" />
              <span className="text-xl font-bold">SajiloBooking</span>
            </div>
            <p className="text-gray-300 mb-4">
              Making event booking simple and efficient for P.D. Technology.
            </p>
            <p className="text-gray-300">© 2025 P.D. Technology</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-white transition">
                  All Events
                </Link>
              </li>
              <li>
                <Link to="/artists" className="text-gray-300 hover:text-white transition">
                  Artists
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-white transition">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="text-gray-300 mb-2">P.D. Technology</p>
            <p className="text-gray-300 mb-2">Kathmandu, Nepal</p>
            <p className="text-gray-300 mb-2">info@sajilo.com</p>
            <p className="text-gray-300">+977 9812345678</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
