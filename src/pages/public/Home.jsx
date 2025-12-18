import {
  HeroSection,
  AdvertisedTickets,
  LatestTickets,
  PopularRoutes,
  WhyChooseUs,
  Stats,
  Testimonials,
  Newsletter,
  Partners,
} from '../../components/home';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section with Search */}
      <HeroSection />

      {/* Featured/Advertised Tickets */}
      <AdvertisedTickets />

      {/* Latest Tickets */}
      <LatestTickets />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Stats Counter */}
      <Stats />

      {/* Popular Routes */}
      <PopularRoutes />

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter Subscription */}
      <Newsletter />

      {/* Partners */}
      <Partners />
    </div>
  );
};

export default Home;