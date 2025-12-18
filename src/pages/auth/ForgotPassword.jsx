import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { HiMail, HiArrowLeft } from 'react-icons/hi';
import { useAuth } from '../../hooks';
import { Button, Input, ErrorMessage } from '../../components/common';
import { showSuccess, showError } from '../../utils/toastUtils';
import { isValidEmail } from '../../utils/validators';

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [authError, setAuthError] = useState('');
  const { resetPassword } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm({
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setAuthError('');

    try {
      await resetPassword(data.email);
      setIsEmailSent(true);
      showSuccess('Password reset email sent!');
    } catch (error) {
      console.error('Reset password error:', error);
      const errorMessage = getFirebaseErrorMessage(error.code);
      setAuthError(errorMessage);
      showError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const getFirebaseErrorMessage = (code) => {
    switch (code) {
      case 'auth/user-not-found':
        return 'No account found with this email.';
      case 'auth/invalid-email':
        return 'Invalid email address.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.';
      default:
        return 'Failed to send reset email. Please try again.';
    }
  };

  if (isEmailSent) {
    return (
      <div className="space-y-6 text-center">
        {/* Success Icon */}
        <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center">
          <HiMail className="w-8 h-8 text-success" />
        </div>

        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
            Check Your Email
          </h1>
          <p className="mt-2 text-base-content/60">
            We've sent a password reset link to{' '}
            <span className="font-medium text-base-content">
              {getValues('email')}
            </span>
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-base-200 rounded-lg p-4 text-sm text-base-content/70">
          <p>
            Click the link in the email to reset your password. If you don't see
            the email, check your spam folder.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            variant="primary"
            fullWidth
            onClick={() => setIsEmailSent(false)}
          >
            Send Another Email
          </Button>
          <Link to="/login">
            <Button variant="ghost" fullWidth leftIcon={<HiArrowLeft />}>
              Back to Login
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
          Forgot Password?
        </h1>
        <p className="mt-2 text-base-content/60">
          No worries! Enter your email and we'll send you a reset link.
        </p>
      </div>

      {/* Error Message */}
      {authError && <ErrorMessage message={authError} />}

      {/* Form */}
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

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isLoading}
        >
          Send Reset Link
        </Button>
      </form>

      {/* Back to Login */}
      <div className="text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 text-sm text-base-content/60 hover:text-primary transition-colors"
        >
          <HiArrowLeft className="w-4 h-4" />
          Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;