import { HiUsers, HiGlobe, HiShieldCheck, HiHeart } from 'react-icons/hi';
import { Container, SectionTitle, Card } from '../../components/common';

const About = () => {
  const values = [
    {
      icon: HiUsers,
      title: 'Customer First',
      description: 'We prioritize our customers\' needs and strive to provide the best travel experience.',
    },
    {
      icon: HiGlobe,
      title: 'Wide Coverage',
      description: 'Access tickets for all major routes across Bangladesh with multiple transport options.',
    },
    {
      icon: HiShieldCheck,
      title: 'Trust & Security',
      description: 'Your transactions are protected with industry-standard security measures.',
    },
    {
      icon: HiHeart,
      title: 'Passion for Travel',
      description: 'We believe travel connects people and creates lasting memories.',
    },
  ];

  const team = [
    {
      name: 'Mohammad Rahman',
      role: 'Founder & CEO',
      image: 'https://i.pravatar.cc/300?img=11',
    },
    {
      name: 'Fatima Ahmed',
      role: 'Head of Operations',
      image: 'https://i.pravatar.cc/300?img=5',
    },
    {
      name: 'Karim Hassan',
      role: 'Technical Lead',
      image: 'https://i.pravatar.cc/300?img=12',
    },
    {
      name: 'Nusrat Jahan',
      role: 'Customer Success',
      image: 'https://i.pravatar.cc/300?img=9',
    },
  ];

  return (
    <div className="py-12 md:py-16">
      <Container>
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-base-content font-heading mb-4">
            About TicketBari
          </h1>
          <p className="text-lg text-base-content/70 leading-relaxed">
            We're on a mission to make travel booking simple, affordable, and accessible for everyone in Bangladesh. Since our founding, we've helped thousands of travelers reach their destinations with ease.
          </p>
        </div>

        {/* Our Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-base-content font-heading mb-4">
              Our Story
            </h2>
            <div className="space-y-4 text-base-content/70">
              <p>
                TicketBari was founded in 2023 with a simple idea: make travel booking as easy as possible for everyone in Bangladesh.
              </p>
              <p>
                We noticed that booking tickets for buses, trains, and launches was often a frustrating experience. Long queues, confusing schedules, and uncertain availability made travel planning stressful.
              </p>
              <p>
                That's why we built TicketBari – a platform where you can compare prices, check availability, and book tickets for any route in just a few clicks.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600"
              alt="Our Team"
              className="rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-lg">
              <p className="text-3xl font-bold">2023</p>
              <p className="text-sm">Founded</p>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <SectionTitle
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} hover className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-xl flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-base-content mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-base-content/60">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Our Team */}
        <div>
          <SectionTitle
            title="Meet Our Team"
            subtitle="The passionate people behind TicketBari"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <Card key={index} hover className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-semibold text-base-content">
                  {member.name}
                </h3>
                <p className="text-sm text-base-content/60">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default About;