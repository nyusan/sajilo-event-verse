
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import ArtistsPage from "./pages/ArtistsPage";
import AboutPage from "./pages/AboutPage";
import FaqPage from "./pages/FaqPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ArtistDashboard from "./pages/ArtistDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBookingsPage from "./pages/AdminBookingsPage";
import AdminArtistPostsPage from "./pages/AdminArtistPostsPage";
import CreateEventPage from "./pages/CreateEventPage";
import MoviesPage from "./pages/MoviesPage";
import TicketVerificationPage from "./pages/TicketVerificationPage";
import EventApprovalPage from "./pages/EventApprovalPage";
import ArtistEvents from "./pages/ArtistEvents";
import ArtistBookingsPage from "./pages/ArtistBookingsPage";
import ArtistPostsPage from "./pages/ArtistPostsPage";
import ProtectedRoute from "./components/ProtectedRoute";
import UserProfile from "./pages/UserProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="events" element={<EventsPage />} />
              <Route path="artists" element={<ArtistsPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="faq" element={<FaqPage />} />
              <Route path="event/:id" element={<EventDetailsPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route path="movies" element={<MoviesPage />} />
              <Route path="profile" element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              } />
              
              {/* Artist Routes */}
              <Route path="artist" element={
                <ProtectedRoute requiredRole="artist">
                  <ArtistDashboard />
                </ProtectedRoute>
              } />
              <Route path="artist/create-event" element={
                <ProtectedRoute requiredRole="artist">
                  <CreateEventPage />
                </ProtectedRoute>
              } />
              <Route path="artist/events" element={
                <ProtectedRoute requiredRole="artist">
                  <ArtistEvents />
                </ProtectedRoute>
              } />
              <Route path="artist/bookings" element={
                <ProtectedRoute requiredRole="artist">
                  <ArtistBookingsPage />
                </ProtectedRoute>
              } />
              <Route path="artist/posts" element={
                <ProtectedRoute requiredRole="artist">
                  <ArtistPostsPage />
                </ProtectedRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="admin" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="admin/events/approval" element={
                <ProtectedRoute requiredRole="admin">
                  <EventApprovalPage />
                </ProtectedRoute>
              } />
              <Route path="admin/bookings" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminBookingsPage />
                </ProtectedRoute>
              } />
              <Route path="admin/artist-posts" element={
                <ProtectedRoute requiredRole="admin">
                  <AdminArtistPostsPage />
                </ProtectedRoute>
              } />
              <Route path="verify-tickets" element={
                <ProtectedRoute>
                  <TicketVerificationPage />
                </ProtectedRoute>
              } />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
