import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { Button } from '../common';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const slides = [
  {
    id: 1,
    title: 'Travel Across Bangladesh',
    subtitle: 'Book bus, train, launch & flight tickets easily',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920',
    cta: 'Book Now',
    link: '/tickets',
  },
  {
    id: 2,
    title: 'Best Prices Guaranteed',
    subtitle: 'Compare prices and get the best deals',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920',
    cta: 'Explore Deals',
    link: '/tickets',
  },
  {
    id: 3,
    title: 'Safe & Secure Booking',
    subtitle: 'Your transactions are protected with us',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1920',
    cta: 'Get Started',
    link: '/register',
  },
];

const HeroSlider = () => {
  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px]">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full">
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-xl">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading mb-4 animate-fade-in">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 mb-8 animate-fade-in animation-delay-200">
                      {slide.subtitle}
                    </p>
                    <Link to={slide.link}>
                      <Button
                        variant="primary"
                        size="lg"
                        className="animate-fade-in animation-delay-400"
                      >
                        {slide.cta}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Styles */}
      <style>{`
        .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: white;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;