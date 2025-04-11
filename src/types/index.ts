
export type Event = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  startDate: string;
  endDate: string;
  location: string;
  availableSeats: number;
  price: number;
  artistId: string;
  artistName: string;
  category: string;
  createdAt: string;
  status: "draft" | "pending" | "approved" | "rejected";
  createdBy: "artist" | "eventManager" | "admin";
  isMovieEvent?: boolean;
  hallId?: string;
  hallName?: string;
};

export type Artist = {
  id: string;
  name: string;
  bio: string;
  imageUrl: string;
  genre: string;
  userId: string;
  createdAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "user" | "artist" | "admin" | "eventManager";
  phone?: string;
};

export type Booking = {
  id: string;
  eventId: string;
  userId: string;
  numberOfSeats: number;
  totalPrice: number;
  bookingDate: string;
  status: "confirmed" | "pending" | "cancelled";
  verificationCode: string;
  qrCodeUrl: string;
  isVerified: boolean;
  verifiedAt?: string;
};

export type MovieHall = {
  id: string;
  name: string;
  location: string;
  totalSeats: number;
  provider: string;
};

export type Movie = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  duration: string;
  genre: string;
  releaseDate: string;
  language: string;
  rating: string;
  hallId: string;
  hallName: string;
  showTimes: string[];
  basePrice: number;
};

export type Post = {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  artistId: string;
  artistName: string;
  createdAt: string;
  likes: number;
  comments: number;
  status: 'draft' | 'published' | 'rejected';
};
