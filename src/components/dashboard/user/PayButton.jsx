import { useState } from 'react';
import { HiCreditCard } from 'react-icons/hi';
import { Button } from '../../common';
import { formatPrice } from '../../../utils/formatters';

const PayButton = ({
  booking,
  onPay,
  isLoading = false,
  disabled = false,
  fullWidth = false,
}) => {
  const canPay = booking.status === 'accepted';

  if (!canPay) {
    return null;
  }

  return (
    <Button
      variant="primary"
      size="md"
      fullWidth={fullWidth}
      onClick={() => onPay(booking)}
      isLoading={isLoading}
      disabled={disabled}
      leftIcon={<HiCreditCard className="w-5 h-5" />}
    >
      Pay {formatPrice(booking.totalPrice)}
    </Button>
  );
};

export default PayButton;