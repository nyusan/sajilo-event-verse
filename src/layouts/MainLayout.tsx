
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Toaster } from "sonner";
import { useAuth } from "../contexts/AuthContext";
import { Bookmark, Calendar, CheckSquare, FileText, Home, Settings, ShoppingBag, Ticket, Users } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const MainLayout = () => {
  const { user } = useAuth();
  const location = useLocation();
  
  const isAdminPath = location.pathname.startsWith('/admin');
  
  // Only show admin sidebar if user is admin and on admin pages
  const showAdminSidebar = user?.role === 'admin' && isAdminPath;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-grow">
        {showAdminSidebar && (
          <aside className="hidden md:flex flex-col w-64 bg-gray-100 border-r border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="font-semibold text-lg">Admin Dashboard</h2>
              <p className="text-sm text-gray-500">Manage your platform</p>
            </div>
            <nav className="p-4 space-y-1">
              <Link 
                to="/admin" 
                className={`flex items-center px-3 py-2 rounded-md ${
                  location.pathname === '/admin' 
                    ? 'bg-sajilo-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Home className="h-4 w-4 mr-3" />
                Dashboard
              </Link>
              <Link 
                to="/admin/bookings" 
                className={`flex items-center px-3 py-2 rounded-md ${
                  location.pathname === '/admin/bookings' 
                    ? 'bg-sajilo-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Ticket className="h-4 w-4 mr-3" />
                Bookings
              </Link>
              <Link 
                to="/admin/artist-posts" 
                className={`flex items-center px-3 py-2 rounded-md ${
                  location.pathname === '/admin/artist-posts' 
                    ? 'bg-sajilo-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <FileText className="h-4 w-4 mr-3" />
                Artist Posts
              </Link>
              <Link 
                to="/admin/events/approval" 
                className={`flex items-center px-3 py-2 rounded-md ${
                  location.pathname === '/admin/events/approval' 
                    ? 'bg-sajilo-primary text-white' 
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
              >
                <CheckSquare className="h-4 w-4 mr-3" />
                Event Approval
              </Link>
            </nav>
          </aside>
        )}
        <main className={`flex-grow container mx-auto px-4 py-8 ${showAdminSidebar ? 'md:pl-0' : ''}`}>
          <Outlet />
        </main>
      </div>
      <Footer />
      <Toaster position="top-right" />
    </div>
  );
};

export default MainLayout;
