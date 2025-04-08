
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
  role: "user" | "artist" | "admin";
};

export type Booking = {
  id: string;
  eventId: string;
  userId: string;
  numberOfSeats: number;
  totalPrice: number;
  bookingDate: string;
  status: "confirmed" | "pending" | "cancelled";
};
