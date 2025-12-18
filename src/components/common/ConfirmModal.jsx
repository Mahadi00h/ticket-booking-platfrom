import Modal from './Modal';
import Button from './Button';
import { HiExclamation, HiCheck, HiX } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'warning',
  isLoading = false,
}) => {
  const variants = {
    warning: {
      icon: HiExclamation,
      iconBg: 'bg-warning/10',
      iconColor: 'text-warning',
      buttonVariant: 'warning',
    },
    danger: {
      icon: HiExclamation,
      iconBg: 'bg-error/10',
      iconColor: 'text-error',
      buttonVariant: 'error',
    },
    success: {
      icon: HiCheck,
      iconBg: 'bg-success/10',
      iconColor: 'text-success',
      buttonVariant: 'success',
    },
    info: {
      icon: HiExclamation,
      iconBg: 'bg-info/10',
      iconColor: 'text-info',
      buttonVariant: 'primary',
    },
  };

  const { icon: Icon, iconBg, iconColor, buttonVariant } = variants[variant];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="p-6">
        <div className="flex flex-col items-center text-center">
          {/* Icon */}
          <div
            className={cn(
              'w-12 h-12 rounded-full flex items-center justify-center mb-4',
              iconBg
            )}
          >
            <Icon className={cn('w-6 h-6', iconColor)} />
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-base-content mb-2">
            {title}
          </h3>

          {/* Message */}
          <p className="text-base-content/60 mb-6">{message}</p>

          {/* Actions */}
          <div className="flex gap-3 w-full">
            <Button
              variant="ghost"
              onClick={onClose}
              disabled={isLoading}
              fullWidth
            >
              {cancelText}
            </Button>
            <Button
              variant={buttonVariant}
              onClick={onConfirm}
              isLoading={isLoading}
              fullWidth
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmModal;