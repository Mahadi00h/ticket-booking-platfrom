import { useState } from 'react';
import { HiDownload } from 'react-icons/hi';
import { Button } from '../common';
import { downloadTicketPDF } from './TicketPDF';
import { showSuccess, showError } from '../../utils/toastUtils';

const PDFDownloadButton = ({
  booking,
  variant = 'primary',
  size = 'md',
  fullWidth = true,
  label = 'Download Ticket PDF',
}) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (!booking) {
      showError('Booking information not available');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Small delay for UX
      await new Promise(resolve => setTimeout(resolve, 500));
      
      downloadTicketPDF(booking);
      showSuccess('Ticket PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF generation error:', error);
      showError('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      onClick={handleDownload}
      isLoading={isGenerating}
      disabled={!booking || booking.status !== 'paid'}
      leftIcon={<HiDownload className="w-5 h-5" />}
    >
      {isGenerating ? 'Generating PDF...' : label}
    </Button>
  );
};

export default PDFDownloadButton;