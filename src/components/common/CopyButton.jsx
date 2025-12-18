import { useState } from 'react';
import { HiClipboard, HiClipboardCheck } from 'react-icons/hi';
import { cn } from '../../utils/cn';
import { copyToClipboard } from '../../utils/helpers';
import { showSuccess } from '../../utils/toastUtils';

const CopyButton = ({ text, successMessage = 'Copied!', className }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      showSuccess(successMessage);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={cn(
        'p-1.5 rounded hover:bg-base-200 transition-colors',
        copied && 'text-success',
        className
      )}
      title="Copy to clipboard"
    >
      {copied ? (
        <HiClipboardCheck className="w-4 h-4" />
      ) : (
        <HiClipboard className="w-4 h-4" />
      )}
    </button>
  );
};

export default CopyButton;