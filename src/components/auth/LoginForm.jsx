import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiMail } from 'react-icons/hi';
import { useAuth } from '../../hooks';
import { Button, Input, ErrorMessage } from '../common';
import PasswordInput from './PasswordInput';
import SocialLogin from './SocialLogin';
import AuthDivider from './AuthDivider';
import { showSuccess, showError } from '../../utils/toastUtils';
import { isValidEmail } from '../../utils/validators';

const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const { login, dbUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setAuthError('');

    try {
      await login(data.email, data.password);
      showSuccess('Login successful!');
      if (dbUser?.role === 'vendor') {
        navigate('/dashboard/vendor');
      } else if (dbUser?.role === 'admin') {
        navigate('/dashboard/admin');
      } else {
        navigate(from, { replace: true });
      }
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage = getFirebaseErrorMessage(error.code);
      setAuthError(errorMessage);
      showError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSuccess = () => {
    showSuccess('Login successful!');
    navigate(from, { replace: true });
  };

  const getFirebaseErrorMessage = (code) => {
    switch (code) {
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/wrong-password':
        return 'Incorrect password.';
      case 'auth/invalid-email':
        return 'Invalid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';
      case 'auth/invalid-credential':
        return 'Invalid email or password.';
      default:
        return 'Login failed. Please try again.';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
          Welcome Back
        </h1>
        <p className="mt-2 text-base-content/60">
          Sign in to continue to TicketBari
        </p>
      </div>

      {/* Error Message */}
      {authError && <ErrorMessage message={authError} />}

      {/* Social Login */}
      <SocialLogin onSuccess={handleSocialSuccess} />

      {/* Divider */}
      <AuthDivider text="or continue with email" />

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Email */}
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          leftIcon={<HiMail className="w-5 h-5" />}
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            validate: (value) =>
              isValidEmail(value) || 'Please enter a valid email',
          })}
        />

        {/* Password */}
        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          error={errors.password?.message}
          {...register('password', {
            required: 'Password is required',
          })}
        />

        {/* Forgot Password */}
        <div className="text-right">
          <Link
            to="/forgot-password"
            className="text-sm text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isLoading}
          className="mt-6"
        >
          Sign In
        </Button>
      </form>

      {/* Register Link */}
      <p className="text-center text-sm text-base-content/60">
        Don't have an account?{' '}
        <Link
          to="/register"
          className="text-primary font-medium hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
