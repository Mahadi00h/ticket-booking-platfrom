import { whyChooseUs } from '../../data';
import { SectionTitle, Card } from '../common';
import { cn } from '../../utils/cn';

const WhyChooseUs = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Why Choose TicketBari?"
          subtitle="We make your travel experience seamless and enjoyable"
        />

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((feature, index) => (
            <Card
              key={feature.id}
              hover
              className="text-center group"
              padding="lg"
            >
              {/* Icon */}
              <div
                className={cn(
                  'w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110',
                  feature.bgColor
                )}
              >
                <feature.icon className={cn('w-8 h-8', feature.color)} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-base-content mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-base-content/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;