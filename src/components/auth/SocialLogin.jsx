import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '../../hooks';
import { Button } from '../common';
import { showError } from '../../utils/toastUtils';

const SocialLogin = ({ onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { googleLogin } = useAuth();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await googleLogin();
      onSuccess?.();
    } catch (error) {
      console.error('Google login error:', error);
      showError(error.message || 'Failed to login with Google');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        fullWidth
        onClick={handleGoogleLogin}
        isLoading={isLoading}
        leftIcon={<FcGoogle className="w-5 h-5" />}
        className="border-base-300 hover:bg-base-200"
      >
        Continue with Google
      </Button>
    </div>
  );
};

export default SocialLogin;