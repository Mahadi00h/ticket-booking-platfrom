import toast from 'react-hot-toast';

/**
 * Success toast
 */
export const showSuccess = (message) => {
  toast.success(message);
};

/**
 * Error toast
 */
export const showError = (message) => {
  toast.error(message || 'Something went wrong!');
};

/**
 * Warning toast
 */
export const showWarning = (message) => {
  toast(message, {
    icon: '⚠️',
  });
};

/**
 * Info toast
 */
export const showInfo = (message) => {
  toast(message, {
    icon: 'ℹ️',
  });
};

/**
 * Loading toast (returns toast id for later dismissal)
 */
export const showLoading = (message = 'Loading...') => {
  return toast.loading(message);
};

/**
 * Dismiss toast by id
 */
export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};

/**
 * Dismiss all toasts
 */
export const dismissAllToasts = () => {
  toast.dismiss();
};

/**
 * Promise toast (shows loading, then success/error)
 */
export const showPromise = (promise, messages) => {
  return toast.promise(promise, {
    loading: messages.loading || 'Loading...',
    success: messages.success || 'Success!',
    error: messages.error || 'Something went wrong!',
  });
};

/**
 * Custom toast with action
 */
export const showWithAction = (message, actionLabel, onAction) => {
  toast(
    (t) => (
      <div className="flex items-center gap-4">
        <span>{message}</span>
        <button
          onClick={() => {
            onAction();
            toast.dismiss(t.id);
          }}
          className="btn btn-sm btn-primary"
        >
          {actionLabel}
        </button>
      </div>
    ),
    { duration: 5000 }
  );
};

/**
 * Handle API error and show toast
 */
export const handleApiError = (error) => {
  const message =
    error.response?.data?.message ||
    error.message ||
    'Something went wrong!';
  showError(message);
  return message;
};