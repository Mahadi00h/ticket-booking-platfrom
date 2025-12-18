import { useState } from 'react';
import { HiMail, HiCheckCircle } from 'react-icons/hi';
import { Button, Input } from '../common';
import { showSuccess, showError } from '../../utils/toastUtils';
import { isValidEmail } from '../../utils/validators';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      showError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setIsSubscribed(true);
      showSuccess('Successfully subscribed to newsletter!');
      setEmail('');
    } catch (error) {
      showError('Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubscribed) {
    return (
      <section className="py-12 md:py-16 bg-base-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
            <HiCheckCircle className="w-8 h-8 text-success" />
          </div>
          <h3 className="text-2xl font-bold text-base-content mb-2">
            You're Subscribed!
          </h3>
          <p className="text-base-content/60">
            Thank you for subscribing. You'll receive our latest deals and updates.
          </p>
          <Button
            variant="ghost"
            className="mt-4"
            onClick={() => setIsSubscribed(false)}
          >
            Subscribe another email
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16 bg-base-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
          <HiMail className="w-8 h-8 text-primary" />
        </div>

        {/* Content */}
        <h2 className="text-2xl md:text-3xl font-bold text-base-content font-heading mb-2">
          Stay Updated
        </h2>
        <p className="text-base-content/60 mb-6">
          Subscribe to our newsletter and never miss exclusive deals and travel tips.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>
          <Button type="submit" variant="primary" isLoading={isLoading}>
            Subscribe
          </Button>
        </form>

        {/* Privacy Note */}
        <p className="text-xs text-base-content/50 mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;