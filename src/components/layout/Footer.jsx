import { Link } from 'react-router-dom';
import { FaBus, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi';
import { footerLinks } from '../../data';
import { Container } from '../common';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaFacebook, href: 'https://facebook.com/ticketbari', label: 'Facebook' },
    { icon: FaTwitter, href: 'https://twitter.com/ticketbari', label: 'Twitter' },
    { icon: FaInstagram, href: 'https://instagram.com/ticketbari', label: 'Instagram' },
    { icon: FaLinkedin, href: 'https://linkedin.com/company/ticketbari', label: 'LinkedIn' },
  ];

  const paymentMethods = [
    'Visa',
    'Mastercard',
    'bKash',
    'Nagad',
    'Rocket',
  ];

  return (
    <footer className="bg-base-200 border-t border-base-300">
      {/* Main Footer */}
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <FaBus className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-heading text-primary">
                TicketBari
              </span>
            </Link>
            <p className="text-base-content/60 text-sm leading-relaxed">
              Book bus, train, launch & flight tickets easily. Your trusted travel partner for hassle-free journeys across Bangladesh.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-base-300 flex items-center justify-center text-base-content/70 hover:bg-primary hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-semibold text-base-content mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-base-content/60 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-base font-semibold text-base-content mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <HiMail className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-base-content/60">Email</p>
                  <a
                    href="mailto:support@ticketbari.com"
                    className="text-sm text-base-content hover:text-primary transition-colors"
                  >
                    support@ticketbari.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiPhone className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-base-content/60">Phone</p>
                  <a
                    href="tel:+8801234567890"
                    className="text-sm text-base-content hover:text-primary transition-colors"
                  >
                    +880 1234-567890
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <HiLocationMarker className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-sm text-base-content/60">Address</p>
                  <p className="text-sm text-base-content">
                    Dhaka, Bangladesh
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Payment Methods */}
          <div>
            <h4 className="text-base font-semibold text-base-content mb-4">
              Payment Methods
            </h4>
            <p className="text-sm text-base-content/60 mb-4">
              We accept various payment methods for your convenience.
            </p>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="px-3 py-1.5 bg-base-100 border border-base-300 rounded-lg text-xs font-medium text-base-content"
                >
                  {method}
                </span>
              ))}
            </div>
            {/* Stripe Badge */}
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-base-content/60">Secured by</span>
              <span className="text-sm font-semibold text-primary">Stripe</span>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-base-300">
        <Container>
          <div className="py-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-base-content/60">
              © {currentYear} TicketBari. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link
                to="/privacy"
                className="text-sm text-base-content/60 hover:text-primary transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-sm text-base-content/60 hover:text-primary transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;