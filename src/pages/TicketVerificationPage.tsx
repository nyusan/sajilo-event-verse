
import { useAuth } from "../contexts/AuthContext";
import TicketVerifier from "../components/TicketVerifier";

const TicketVerificationPage = () => {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Ticket Verification</h1>
        <p className="text-gray-500 mt-1">
          Scan QR codes or enter verification codes to validate tickets
        </p>
      </div>

      <TicketVerifier />
    </div>
  );
};

export default TicketVerificationPage;
