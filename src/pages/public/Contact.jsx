import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Container, Card, Input, Textarea, Button, SectionTitle } from '../../components/common';
import { showSuccess, showError } from '../../utils/toastUtils';
import { isValidEmail } from '../../utils/validators';

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      showSuccess('Message sent successfully! We\'ll get back to you soon.');
      reset();
    } catch (error) {
      showError('Failed to send message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: HiMail,
      title: 'Email',
      value: 'support@ticketbari.com',
      link: 'mailto:support@ticketbari.com',
    },
    {
      icon: HiPhone,
      title: 'Phone',
      value: '+880 1234-567890',
      link: 'tel:+8801234567890',
    },
    {
      icon: HiLocationMarker,
      title: 'Address',
      value: 'Dhaka, Bangladesh',
      link: null,
    },
  ];

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <div className="py-12 md:py-16">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-base-content font-heading mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-base-content/70">
            Have questions or need assistance? We're here to help. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <Card key={index} className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-base-content mb-1">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-base-content/70 hover:text-primary transition-colors"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-base-content/70">{info.value}</p>
                  )}
                </div>
              </Card>
            ))}

            {/* Social Links */}
            <Card>
              <h3 className="font-semibold text-base-content mb-4">
                Follow Us
              </h3>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-base-200 rounded-full flex items-center justify-center text-base-content/70 hover:bg-primary hover:text-white transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </Card>

            {/* Working Hours */}
            <Card>
              <h3 className="font-semibold text-base-content mb-4">
                Working Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-base-content/70">Monday - Friday</span>
                  <span className="text-base-content">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-base-content/70">Saturday</span>
                  <span className="text-base-content">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-base-content/70">Sunday</span>
                  <span className="text-error">Closed</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card padding="lg">
              <h2 className="text-xl font-semibold text-base-content mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    placeholder="Enter your name"
                    error={errors.name?.message}
                    {...register('name', {
                      required: 'Name is required',
                    })}
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email"
                    error={errors.email?.message}
                    {...register('email', {
                      required: 'Email is required',
                      validate: (value) =>
                        isValidEmail(value) || 'Please enter a valid email',
                    })}
                  />
                </div>

                <Input
                  label="Subject"
                  placeholder="What is this about?"
                  error={errors.subject?.message}
                  {...register('subject', {
                    required: 'Subject is required',
                  })}
                />

                <Textarea
                  label="Message"
                  placeholder="Write your message here..."
                  rows={6}
                  error={errors.message?.message}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: {
                      value: 20,
                      message: 'Message must be at least 20 characters',
                    },
                  })}
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isLoading}
                  rightIcon={<HiPaperAirplane className="w-5 h-5" />}
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Contact;