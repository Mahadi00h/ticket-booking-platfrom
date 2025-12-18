import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { formatDate, formatTime, formatPrice } from '../../utils/formatters';

export const generateTicketPDF = (booking) => {
  const doc = new jsPDF();
  const { ticket, quantity, totalPrice, bookingReference, user, paidAt } = booking;

  // Colors
  const primaryColor = [59, 130, 246]; // #3b82f6
  const darkColor = [31, 41, 55]; // #1f2937
  const grayColor = [107, 114, 128]; // #6b7280

  // Header
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 40, 'F');

  // Logo/Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('🎫 TicketBari', 20, 25);

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('E-Ticket Confirmation', 150, 25);

  // Booking Reference Box
  doc.setFillColor(240, 240, 240);
  doc.rect(15, 50, 180, 25, 'F');
  
  doc.setTextColor(...darkColor);
  doc.setFontSize(10);
  doc.text('Booking Reference:', 20, 60);
  
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(bookingReference || booking._id?.slice(-8).toUpperCase(), 20, 70);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Booked on: ${formatDate(paidAt || booking.createdAt, 'MMM dd, yyyy hh:mm a')}`, 120, 65);

  // Ticket Details Section
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...primaryColor);
  doc.text('Ticket Details', 20, 95);

  doc.setDrawColor(...primaryColor);
  doc.setLineWidth(0.5);
  doc.line(20, 98, 190, 98);

  // Ticket Info Table
  doc.autoTable({
    startY: 105,
    head: [],
    body: [
      ['Ticket Title', ticket?.title || 'N/A'],
      ['Transport Type', (ticket?.transportType || 'N/A').toUpperCase()],
      ['Route', `${ticket?.fromLocation || 'N/A'} → ${ticket?.toLocation || 'N/A'}`],
      ['Departure Date', formatDate(ticket?.departureDate, 'EEEE, MMMM dd, yyyy')],
      ['Departure Time', formatTime(ticket?.departureTime)],
    ],
    theme: 'plain',
    styles: {
      fontSize: 10,
      cellPadding: 5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50, textColor: grayColor },
      1: { cellWidth: 130, textColor: darkColor },
    },
  });

  // Passenger & Payment Section
  const finalY = doc.lastAutoTable.finalY + 15;

  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...primaryColor);
  doc.text('Passenger & Payment', 20, finalY);

  doc.setDrawColor(...primaryColor);
  doc.line(20, finalY + 3, 190, finalY + 3);

  doc.autoTable({
    startY: finalY + 10,
    head: [],
    body: [
      ['Passenger Name', user?.name || 'N/A'],
      ['Email', user?.email || 'N/A'],
      ['Quantity', `${quantity} ticket(s)`],
      ['Total Amount', formatPrice(totalPrice)],
      ['Payment Status', 'PAID ✓'],
    ],
    theme: 'plain',
    styles: {
      fontSize: 10,
      cellPadding: 5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 50, textColor: grayColor },
      1: { cellWidth: 130, textColor: darkColor },
    },
  });

  // Perks Section (if available)
  if (ticket?.perks && ticket.perks.length > 0) {
    const perksY = doc.lastAutoTable.finalY + 15;
    
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...primaryColor);
    doc.text('Included Perks', 20, perksY);

    doc.setDrawColor(...primaryColor);
    doc.line(20, perksY + 3, 190, perksY + 3);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...darkColor);
    
    const perksText = ticket.perks.map(p => p.charAt(0).toUpperCase() + p.slice(1).replace('_', ' ')).join(' • ');
    doc.text(perksText, 20, perksY + 12);
  }

  // Footer
  const footerY = 270;
  
  doc.setFillColor(240, 240, 240);
  doc.rect(0, footerY - 5, 210, 30, 'F');

  doc.setFontSize(8);
  doc.setTextColor(...grayColor);
  doc.text('Important Notes:', 20, footerY + 2);
  doc.setFontSize(7);
  doc.text('• Please arrive at least 30 minutes before departure time.', 20, footerY + 8);
  doc.text('• Carry a valid ID proof along with this ticket.', 20, footerY + 13);
  doc.text('• This ticket is non-transferable.', 20, footerY + 18);

  doc.text('© 2024 TicketBari. All rights reserved.', 130, footerY + 13);
  doc.text('support@ticketbari.com | +880 1234-567890', 130, footerY + 18);

  return doc;
};

export const downloadTicketPDF = (booking) => {
  const doc = generateTicketPDF(booking);
  const fileName = `TicketBari_${booking.bookingReference || booking._id?.slice(-8)}.pdf`;
  doc.save(fileName);
};

export default { generateTicketPDF, downloadTicketPDF };