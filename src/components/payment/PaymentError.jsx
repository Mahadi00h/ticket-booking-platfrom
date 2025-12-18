import { HiXCircle, HiRefresh, HiSupport } from 'react-icons/hi';
import { Button } from '../common';

const PaymentError = ({ message, onRetry, onClose }) => {
  return (
    <div className="text-center py-6">
      {/* Error Icon */}
      <div className="w-20 h-20 mx-auto mb-6 bg-error/10 rounded-full flex items-center justify-center">
        <HiXCircle className="w-12 h-12 text-error" />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-base-content mb-2">
        Payment Failed
      </h3>
      <p className="text-base-content/60 mb-6">
        {message || 'Something went wrong with your payment. Please try again.'}
      </p>

      {/* Common Issues */}
      <div className="text-left bg-base-200 rounded-lg p-4 mb-6">
        <p className="text-sm font-medium text-base-content mb-2">
          Common issues:
        </p>
        <ul className="text-sm text-base-content/70 space-y-1">
          <li>• Insufficient funds in your account</li>
          <li>• Card declined by issuing bank</li>
          <li>• Incorrect card details</li>
          <li>• Network connectivity issues</li>
        </ul>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <Button
          variant="primary"
          fullWidth
          onClick={onRetry}
          leftIcon={<HiRefresh className="w-5 h-5" />}
        >
          Try Again
        </Button>

        <Button variant="ghost" fullWidth onClick={onClose}>
          Cancel
        </Button>
      </div>

      {/* Support Link */}
      <div className="mt-6 pt-4 border-t border-base-300">
        <p className="text-sm text-base-content/60">
          Need help?{' '}
          <a
            href="mailto:support@ticketbari.com"
            className="text-primary hover:underline inline-flex items-center gap-1"
          >
            <HiSupport className="w-4 h-4" />
            Contact Support
          </a>
        </p>
      </div>
    </div>
  );
};

export default PaymentError;