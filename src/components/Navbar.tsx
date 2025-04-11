
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "../contexts/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, User, Ticket, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getProfileLink = () => {
    if (user?.role === "admin") return "/admin";
    if (user?.role === "artist") return "/artist";
    return "/profile";
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Ticket className="h-8 w-8 text-sajilo-primary" />
              <span className="text-xl font-bold text-sajilo-secondary">
                SajiloBooking
              </span>
            </Link>
            <div className="hidden md:flex ml-10 space-x-8">
              <Link to="/" className="nav-link text-gray-700 hover:text-sajilo-primary">
                Home
              </Link>
              <Link to="/events" className="nav-link text-gray-700 hover:text-sajilo-primary">
                Events
              </Link>
              <Link to="/artists" className="nav-link text-gray-700 hover:text-sajilo-primary">
                Artists
              </Link>
              <Link to="/movies" className="nav-link text-gray-700 hover:text-sajilo-primary">
                Movies
              </Link>
              <Link to="/about" className="nav-link text-gray-700 hover:text-sajilo-primary">
                About
              </Link>
              <Link to="/faq" className="nav-link text-gray-700 hover:text-sajilo-primary">
                FAQ
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar>
                      <AvatarFallback className="bg-sajilo-primary text-white">
                        {user?.name ? getInitials(user.name) : "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => navigate(getProfileLink())}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  {user?.role === "artist" && (
                    <>
                      <DropdownMenuItem onClick={() => navigate("/artist/create-event")}>
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>Create Event</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate("/artist/events")}>
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>My Events</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate("/artist/bookings")}>
                        <Ticket className="mr-2 h-4 w-4" />
                        <span>Bookings</span>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuItem onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
                <Button
                  onClick={() => navigate("/register")}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="py-2 px-4 space-y-2">
            <Link 
              to="/"
              className="block py-2 px-4 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/events"
              className="block py-2 px-4 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Events
            </Link>
            <Link 
              to="/artists"
              className="block py-2 px-4 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Artists
            </Link>
            <Link 
              to="/movies"
              className="block py-2 px-4 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              Movies
            </Link>
            <Link 
              to="/about"
              className="block py-2 px-4 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/faq"
              className="block py-2 px-4 hover:bg-gray-100 rounded"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </Link>
            
            {isAuthenticated ? (
              <>
                <div className="border-t my-2"></div>
                <Link 
                  to={getProfileLink()}
                  className="block py-2 px-4 hover:bg-gray-100 rounded"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Profile
                </Link>
                {user?.role === "artist" && (
                  <>
                    <Link 
                      to="/artist/create-event"
                      className="block py-2 px-4 hover:bg-gray-100 rounded"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Create Event
                    </Link>
                    <Link 
                      to="/artist/events"
                      className="block py-2 px-4 hover:bg-gray-100 rounded"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      My Events
                    </Link>
                  </>
                )}
                <button 
                  className="block w-full text-left py-2 px-4 hover:bg-gray-100 rounded text-red-500"
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <div className="border-t my-2"></div>
                <div className="px-4 py-2 flex flex-col space-y-2">
                  <Button
                    variant="outline"
                    onClick={() => {
                      navigate("/login");
                      setIsMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      navigate("/register");
                      setIsMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Sign Up
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
