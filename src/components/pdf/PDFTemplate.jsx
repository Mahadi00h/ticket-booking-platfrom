/**
 * PDF Template Component
 * This component provides the visual template reference for PDF generation
 * Note: This is not rendered in React, but serves as a reference for jsPDF styling
 */

import { formatDate, formatTime, formatPrice } from '../../utils/formatters';

// Template structure for reference (used by TicketPDF.jsx)
const PDFTemplate = ({ booking }) => {
  const { ticket, quantity, totalPrice, bookingReference, user, paidAt } = booking;

  return (
    <div className="w-[210mm] min-h-[297mm] bg-white p-0 font-sans">
      {/* Header */}
      <div className="bg-primary h-[40mm] flex items-center justify-between px-[20mm] text-white">
        <div>
          <h1 className="text-2xl font-bold">🎫 TicketBari</h1>
        </div>
        <div className="text-right">
          <p className="text-sm">E-Ticket Confirmation</p>
        </div>
      </div>

      {/* Booking Reference Box */}
      <div className="mx-[15mm] mt-[10mm] bg-gray-100 p-4 rounded">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500">Booking Reference:</p>
            <p className="text-xl font-bold font-mono text-primary">
              {bookingReference || booking._id?.slice(-8).toUpperCase()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Booked on:</p>
            <p className="text-sm">
              {formatDate(paidAt || booking.createdAt, 'MMM dd, yyyy hh:mm a')}
            </p>
          </div>
        </div>
      </div>

      {/* Ticket Details Section */}
      <div className="mx-[15mm] mt-[15mm]">
        <h2 className="text-lg font-bold text-primary border-b-2 border-primary pb-1 mb-4">
          Ticket Details
        </h2>
        <table className="w-full">
          <tbody>
            <tr>
              <td className="py-2 text-gray-500 font-medium w-1/3">Ticket Title</td>
              <td className="py-2">{ticket?.title || 'N/A'}</td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Transport Type</td>
              <td className="py-2 uppercase">{ticket?.transportType || 'N/A'}</td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Route</td>
              <td className="py-2">
                {ticket?.fromLocation || 'N/A'} → {ticket?.toLocation || 'N/A'}
              </td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Departure Date</td>
              <td className="py-2">
                {formatDate(ticket?.departureDate, 'EEEE, MMMM dd, yyyy')}
              </td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Departure Time</td>
              <td className="py-2">{formatTime(ticket?.departureTime)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Passenger & Payment Section */}
      <div className="mx-[15mm] mt-[15mm]">
        <h2 className="text-lg font-bold text-primary border-b-2 border-primary pb-1 mb-4">
          Passenger & Payment
        </h2>
        <table className="w-full">
          <tbody>
            <tr>
              <td className="py-2 text-gray-500 font-medium w-1/3">Passenger Name</td>
              <td className="py-2">{user?.name || 'N/A'}</td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Email</td>
              <td className="py-2">{user?.email || 'N/A'}</td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Quantity</td>
              <td className="py-2">{quantity} ticket(s)</td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Total Amount</td>
              <td className="py-2 font-bold text-primary">{formatPrice(totalPrice)}</td>
            </tr>
            <tr>
              <td className="py-2 text-gray-500 font-medium">Payment Status</td>
              <td className="py-2 text-green-600 font-bold">PAID ✓</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Perks Section */}
      {ticket?.perks && ticket.perks.length > 0 && (
        <div className="mx-[15mm] mt-[15mm]">
          <h2 className="text-lg font-bold text-primary border-b-2 border-primary pb-1 mb-4">
            Included Perks
          </h2>
          <div className="flex flex-wrap gap-2">
            {ticket.perks.map((perk, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm capitalize"
              >
                {perk.replace('_', ' ')}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* QR Code Placeholder */}
      <div className="mx-[15mm] mt-[15mm] flex justify-center">
        <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
          <span className="text-gray-400 text-xs">QR Code</span>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-gray-100 px-[15mm] py-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs font-medium text-gray-600 mb-1">Important Notes:</p>
            <ul className="text-[10px] text-gray-500 space-y-0.5">
              <li>• Please arrive at least 30 minutes before departure time.</li>
              <li>• Carry a valid ID proof along with this ticket.</li>
              <li>• This ticket is non-transferable.</li>
            </ul>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">© 2024 TicketBari</p>
            <p className="text-[10px] text-gray-400">support@ticketbari.com</p>
            <p className="text-[10px] text-gray-400">+880 1234-567890</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export template configuration for PDF generation
export const PDF_CONFIG = {
  pageSize: 'a4',
  orientation: 'portrait',
  margins: {
    top: 15,
    right: 15,
    bottom: 20,
    left: 15,
  },
  colors: {
    primary: [59, 130, 246],     // #3b82f6
    secondary: [34, 197, 94],    // #22c55e
    dark: [31, 41, 55],          // #1f2937
    gray: [107, 114, 128],       // #6b7280
    lightGray: [240, 240, 240],  // #f0f0f0
    success: [34, 197, 94],      // #22c55e
    error: [239, 68, 68],        // #ef4444
  },
  fonts: {
    heading: 'helvetica',
    body: 'helvetica',
  },
  sections: {
    header: {
      height: 40,
      backgroundColor: 'primary',
    },
    bookingRef: {
      marginTop: 10,
      padding: 4,
      backgroundColor: 'lightGray',
    },
    ticketDetails: {
      marginTop: 15,
    },
    passengerPayment: {
      marginTop: 15,
    },
    perks: {
      marginTop: 15,
    },
    footer: {
      height: 25,
      backgroundColor: 'lightGray',
    },
  },
};

// Helper function to generate styled text
export const generateStyledText = (doc, text, options = {}) => {
  const {
    x = 20,
    y = 20,
    fontSize = 10,
    fontStyle = 'normal',
    color = PDF_CONFIG.colors.dark,
    align = 'left',
  } = options;

  doc.setFontSize(fontSize);
  doc.setFont(PDF_CONFIG.fonts.body, fontStyle);
  doc.setTextColor(...color);
  doc.text(text, x, y, { align });
};

// Helper function to draw a section header
export const drawSectionHeader = (doc, title, y) => {
  doc.setFontSize(14);
  doc.setFont(PDF_CONFIG.fonts.heading, 'bold');
  doc.setTextColor(...PDF_CONFIG.colors.primary);
  doc.text(title, 20, y);

  doc.setDrawColor(...PDF_CONFIG.colors.primary);
  doc.setLineWidth(0.5);
  doc.line(20, y + 3, 190, y + 3);

  return y + 10;
};

// Helper function to draw info row
export const drawInfoRow = (doc, label, value, y, options = {}) => {
  const { labelWidth = 50, valueWidth = 130 } = options;

  doc.setFontSize(10);
  doc.setFont(PDF_CONFIG.fonts.body, 'bold');
  doc.setTextColor(...PDF_CONFIG.colors.gray);
  doc.text(label, 20, y);

  doc.setFont(PDF_CONFIG.fonts.body, 'normal');
  doc.setTextColor(...PDF_CONFIG.colors.dark);
  doc.text(value, 20 + labelWidth, y);

  return y + 8;
};

export default PDFTemplate;