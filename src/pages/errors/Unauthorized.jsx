import { Link } from 'react-router-dom';
import { HiHome, HiLockClosed, HiLogin } from 'react-icons/hi';
import { Button } from '../../components/common';
import { useAuth } from '../../hooks';

const Unauthorized = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-24 h-24 mx-auto mb-8 bg-error/10 rounded-full flex items-center justify-center">
          <HiLockClosed className="w-12 h-12 text-error" />
        </div>

        {/* Content */}
        <h2 className="text-2xl md:text-3xl font-bold text-base-content font-heading mb-4">
          Access Denied
        </h2>
        <p className="text-base-content/60 mb-8">
          {isAuthenticated
            ? "You don't have permission to access this page. Please contact an administrator if you believe this is an error."
            : 'You need to be logged in to access this page. Please sign in to continue.'}
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button variant="primary" leftIcon={<HiHome className="w-5 h-5" />}>
              Go to Home
            </Button>
          </Link>
          {!isAuthenticated && (
            <Link to="/login">
              <Button
                variant="outline"
                leftIcon={<HiLogin className="w-5 h-5" />}
              >
                Sign In
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;