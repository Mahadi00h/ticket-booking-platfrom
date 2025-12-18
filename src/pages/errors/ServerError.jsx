import { Link } from 'react-router-dom';
import { HiHome, HiRefresh, HiExclamation } from 'react-icons/hi';
import { Button } from '../../components/common';

const ServerError = () => {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-8 bg-warning/10 rounded-full flex items-center justify-center">
          <HiExclamation className="w-12 h-12 text-warning" />
        </div>

        {/* Content */}
        <h2 className="text-2xl md:text-3xl font-bold text-base-content font-heading mb-4">
          Something Went Wrong
        </h2>
        <p className="text-base-content/60 mb-8">
          We're experiencing some technical difficulties. Please try again later
          or contact support if the problem persists.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="primary"
            leftIcon={<HiRefresh className="w-5 h-5" />}
            onClick={handleRefresh}
          >
            Try Again
          </Button>
          <Link to="/">
            <Button variant="outline" leftIcon={<HiHome className="w-5 h-5" />}>
              Go to Home
            </Button>
          </Link>
        </div>

        {/* Support Info */}
        <div className="mt-8 p-4 bg-base-200 rounded-lg">
          <p className="text-sm text-base-content/60">
            Need help?{' '}
            <a
              href="mailto:support@ticketbari.com"
              className="text-primary hover:underline"
            >
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServerError;