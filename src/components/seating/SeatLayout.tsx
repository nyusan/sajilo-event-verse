
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type SeatType = {
  id: string;
  row: string;
  number: number;
  type: "standard" | "premium" | "vip";
  price: number;
  isAvailable: boolean;
  isSelected?: boolean;
};

type SeatLayoutProps = {
  seats: SeatType[];
  maxSelectableSeats: number;
  onSeatsSelected: (selectedSeats: SeatType[]) => void;
};

const SeatLayout = ({ seats, maxSelectableSeats, onSeatsSelected }: SeatLayoutProps) => {
  const [selectedSeats, setSelectedSeats] = useState<SeatType[]>([]);

  const handleSeatClick = (seat: SeatType) => {
    if (!seat.isAvailable) return;

    const isSeatSelected = selectedSeats.some(s => s.id === seat.id);

    if (isSeatSelected) {
      // Deselect the seat
      setSelectedSeats(prevSeats => {
        const newSelection = prevSeats.filter(s => s.id !== seat.id);
        onSeatsSelected(newSelection);
        return newSelection;
      });
    } else {
      // Select the seat if under the maximum limit
      if (selectedSeats.length < maxSelectableSeats) {
        setSelectedSeats(prevSeats => {
          const newSelection = [...prevSeats, seat];
          onSeatsSelected(newSelection);
          return newSelection;
        });
      }
    }
  };

  const isSeatSelected = (seatId: string) => {
    return selectedSeats.some(seat => seat.id === seatId);
  };

  // Group seats by row for better display
  const seatsByRow = seats.reduce<Record<string, SeatType[]>>((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = [];
    }
    acc[seat.row].push(seat);
    return acc;
  }, {});

  // Sort rows alphabetically
  const sortedRows = Object.keys(seatsByRow).sort();

  return (
    <div className="seat-layout-container">
      <div className="bg-gray-100 p-6 rounded-lg mb-6">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold mb-4">Select Your Seats</h3>
          <p className="text-gray-600 mb-2">
            You can select up to {maxSelectableSeats} seats.
          </p>
          <p className="text-sm text-gray-500">
            Selected: {selectedSeats.length} / {maxSelectableSeats}
          </p>
        </div>

        <div className="mx-auto mb-8 text-center">
          <div className="bg-gray-300 h-1 w-3/4 mx-auto mb-2 rounded-full"></div>
          <div className="text-sm text-gray-500">STAGE</div>
        </div>

        <div className="grid gap-y-2 max-w-3xl mx-auto">
          {sortedRows.map(row => (
            <div key={row} className="flex items-center justify-center gap-1">
              <div className="w-8 text-right pr-2 font-semibold text-gray-700">{row}</div>
              <div className="flex gap-1 flex-wrap justify-center">
                {seatsByRow[row].map(seat => (
                  <Button
                    key={seat.id}
                    variant="outline"
                    size="sm"
                    disabled={!seat.isAvailable}
                    onClick={() => handleSeatClick(seat)}
                    className={cn(
                      "w-10 h-8 p-0 flex items-center justify-center rounded text-xs",
                      !seat.isAvailable && "bg-gray-200 text-gray-400 line-through",
                      isSeatSelected(seat.id) && "bg-sajilo-primary text-white",
                      seat.type === "premium" && "border-amber-500",
                      seat.type === "vip" && "border-purple-500"
                    )}
                  >
                    {seat.number}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6 mt-8">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-gray-200 mr-2 rounded"></div>
            <span className="text-sm">Unavailable</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border border-gray-300 mr-2 rounded"></div>
            <span className="text-sm">Standard</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border border-amber-500 mr-2 rounded"></div>
            <span className="text-sm">Premium</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 border border-purple-500 mr-2 rounded"></div>
            <span className="text-sm">VIP</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-sajilo-primary mr-2 rounded"></div>
            <span className="text-sm">Selected</span>
          </div>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className="bg-white p-4 rounded-lg border mb-4">
          <h4 className="font-semibold mb-2">Selected Seats:</h4>
          <div className="flex flex-wrap gap-2">
            {selectedSeats.map(seat => (
              <div key={seat.id} className="flex items-center text-sm">
                <span className="bg-sajilo-primary text-white px-2 py-1 rounded">
                  {seat.row}-{seat.number}
                </span>
                <span className="ml-1 text-gray-700">
                  (Rs. {seat.price})
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 text-right">
            <p className="font-semibold">
              Total: Rs. {selectedSeats.reduce((sum, seat) => sum + seat.price, 0)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatLayout;
