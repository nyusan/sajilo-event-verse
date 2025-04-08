
import { format, parseISO } from "date-fns";

// Format date for display (e.g., "Jan 15, 2025")
export const formatDate = (dateString: string): string => {
  return format(parseISO(dateString), "MMM d, yyyy");
};

// Format time for display (e.g., "6:00 PM")
export const formatTime = (dateString: string): string => {
  return format(parseISO(dateString), "h:mm a");
};

// Format date and time for display (e.g., "Jan 15, 2025 at 6:00 PM")
export const formatDateTime = (dateString: string): string => {
  return format(parseISO(dateString), "MMM d, yyyy 'at' h:mm a");
};

// Get date range for an event (e.g., "Jan 15 - Jan 17, 2025")
export const getDateRange = (startDate: string, endDate: string): string => {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  
  // If same day event
  if (format(start, "yyyy-MM-dd") === format(end, "yyyy-MM-dd")) {
    return `${format(start, "MMM d, yyyy")}`;
  }
  
  // If same month event
  if (format(start, "yyyy-MM") === format(end, "yyyy-MM")) {
    return `${format(start, "MMM d")} - ${format(end, "d, yyyy")}`;
  }
  
  // Different months event
  return `${format(start, "MMM d")} - ${format(end, "MMM d, yyyy")}`;
};

// Get time range for an event (e.g., "6:00 PM - 9:00 PM")
export const getTimeRange = (startDate: string, endDate: string): string => {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  
  return `${format(start, "h:mm a")} - ${format(end, "h:mm a")}`;
};
