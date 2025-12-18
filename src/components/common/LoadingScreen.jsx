import Spinner from './Spinner';

const LoadingScreen = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-base-100">
      <div className="flex flex-col items-center gap-4">
        {/* Logo */}
        <div className="text-3xl font-bold text-primary font-heading">
          🎫 TicketBari
        </div>
        
        {/* Spinner */}
        <Spinner size="xl" className="text-primary" />
        
        {/* Message */}
        <p className="text-base-content/70 animate-pulse">{message}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;