import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { HiMail, HiUser, HiPhotograph, HiOfficeBuilding } from 'react-icons/hi';
import { useAuth } from '../../hooks';
import { Button, Input, ErrorMessage } from '../common';
import PasswordInput from './PasswordInput';
import PasswordStrength from './PasswordStrength';
import SocialLogin from './SocialLogin';
import AuthDivider from './AuthDivider';
import { showSuccess, showError } from '../../utils/toastUtils';
import { isValidEmail, validatePassword, isValidUrl } from '../../utils/validators';

const RegisterForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isVendor, setIsVendor] = useState(false);
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      photoURL: '',
      password: '',
      vendorCode: '',
    },
  });

  const watchPassword = watch('password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    setAuthError('');

    // Validate password
    const passwordValidation = validatePassword(data.password);
    if (!passwordValidation.isValid) {
      setAuthError(passwordValidation.errors[0]);
      setIsLoading(false);
      return;
    }

    try {
      await registerUser(
        data.email,
        data.password,
        data.name,
        data.photoURL,
        isVendor,
        data.vendorCode
      );
      showSuccess('Registration successful!');
      navigate('/');
    } catch (error) {
      console.error('Registration error:', error);
      const errorMessage = getFirebaseErrorMessage(error.code);
      setAuthError(errorMessage);
      showError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSuccess = () => {
    showSuccess('Registration successful!');
    navigate('/');
  };

  const getFirebaseErrorMessage = (code) => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/invalid-email':
        return 'Invalid email address.';
      case 'auth/operation-not-allowed':
        return 'Email/password accounts are not enabled.';
      case 'auth/weak-password':
        return 'Password is too weak.';
      default:
        return 'Registration failed. Please try again.';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
          Create Account
        </h1>
        <p className="mt-2 text-base-content/60">
          Join TicketBari and start booking tickets
        </p>
      </div>

      {/* Error Message */}
      {authError && <ErrorMessage message={authError} />}

      {/* Social Login */}
      <SocialLogin onSuccess={handleSocialSuccess} />

      {/* Divider */}
      <AuthDivider text="or register with email" />

      {/* Register Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Role Switcher */}
        <div className="flex items-center justify-center gap-4">
          <label className="label cursor-pointer">
            <span className="label-text mr-2">Register as a user</span>
            <input
              type="radio"
              name="role"
              className="radio radio-primary"
              checked={!isVendor}
              onChange={() => setIsVendor(false)}
            />
          </label>
          <label className="label cursor-pointer">
            <span className="label-text mr-2">Register as a vendor</span>
            <input
              type="radio"
              name="role"
              className="radio radio-primary"
              checked={isVendor}
              onChange={() => setIsVendor(true)}
            />
          </label>
        </div>

        {/* Name */}
        <Input
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          leftIcon={<HiUser className="w-5 h-5" />}
          error={errors.name?.message}
          {...register('name', {
            required: 'Name is required',
            minLength: {
              value: 2,
              message: 'Name must be at least 2 characters',
            },
            maxLength: {
              value: 50,
              message: 'Name cannot exceed 50 characters',
            },
          })}
        />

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

        {/* Photo URL */}
        <Input
          label="Photo URL (Optional)"
          type="url"
          placeholder="Enter your photo URL"
          leftIcon={<HiPhotograph className="w-5 h-5" />}
          error={errors.photoURL?.message}
          {...register('photoURL', {
            validate: (value) => {
              if (!value) return true;
              return isValidUrl(value) || 'Please enter a valid URL';
            },
          })}
        />

        {/* Password */}
        <div>
          <PasswordInput
            label="Password"
            placeholder="Create a password"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
              validate: (value) => {
                const validation = validatePassword(value);
                return validation.isValid || validation.errors[0];
              },
            })}
          />
          <PasswordStrength password={watchPassword} />
        </div>

        {/* Vendor Code */}
        {isVendor && (
          <Input
            label="Vendor Code"
            type="text"
            placeholder="Enter your vendor code"
            leftIcon={<HiOfficeBuilding className="w-5 h-5" />}
            error={errors.vendorCode?.message}
            {...register('vendorCode', {
              required: 'Vendor code is required',
            })}
          />
        )}

        {/* Terms & Conditions */}
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            className="checkbox checkbox-primary checkbox-sm mt-1"
            {...register('terms', {
              required: 'You must accept the terms and conditions',
            })}
          />
          <label htmlFor="terms" className="text-sm text-base-content/70">
            I agree to the{' '}
            <Link to="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
          </label>
        </div>
        {errors.terms && (
          <p className="text-error text-xs mt-1">{errors.terms.message}</p>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isLoading}
          className="mt-6"
        >
          Create Account
        </Button>
      </form>

      {/* Login Link */}
      <p className="text-center text-sm text-base-content/60">
        Already have an account?{' '}
        <Link to="/login" className="text-primary font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default RegisterForm;
