import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { HiStar } from 'react-icons/hi';
import { testimonials } from '../../data';
import { SectionTitle, Card, Avatar } from '../common';

import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials = () => {
  return (
    <section className="py-12 md:py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="What Our Customers Say"
          subtitle="Real experiences from real travelers"
        />

        {/* Testimonials Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <Card className="h-full">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, index) => (
                    <HiStar
                      key={index}
                      className={`w-5 h-5 ${
                        index < testimonial.rating
                          ? 'text-warning'
                          : 'text-base-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-base-content/80 mb-6 leading-relaxed">
                  "{testimonial.comment}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto">
                  <Avatar
                    src={testimonial.avatar}
                    name={testimonial.name}
                    size="md"
                  />
                  <div>
                    <p className="font-semibold text-base-content">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-base-content/60">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;