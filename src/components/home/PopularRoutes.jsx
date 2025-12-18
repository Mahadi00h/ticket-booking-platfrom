import { Link } from 'react-router-dom';
import { HiArrowRight, HiLocationMarker } from 'react-icons/hi';
import { popularRoutes } from '../../data';
import { SectionTitle, Card } from '../common';
import { getTransportType } from '../../data/transportTypes';
import { formatPrice } from '../../utils/formatters';

const PopularRoutes = () => {
  return (
    <section className="py-12 md:py-16 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Popular Routes"
          subtitle="Most booked routes by our travelers"
        />

        {/* Routes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRoutes.map((route) => (
            <Link
              key={route.id}
              to={`/tickets?from=${route.from}&to=${route.to}`}
              className="group"
            >
              <Card hover className="overflow-hidden h-full">
                {/* Image */}
                <div className="relative h-40 -m-4 mb-4 overflow-hidden">
                  <img
                    src={route.image}
                    alt={`${route.from} to ${route.to}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Route Badge */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 text-white">
                      <HiLocationMarker className="w-4 h-4" />
                      <span className="font-medium">{route.from}</span>
                      <HiArrowRight className="w-4 h-4" />
                      <span className="font-medium">{route.to}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 pt-0">
                  {/* Transport Types */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {route.transportTypes.map((type) => {
                      const transport = getTransportType(type);
                      const Icon = transport.icon;
                      return (
                        <span
                          key={type}
                          className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${transport.bgColor} ${transport.color}`}
                        >
                          <Icon className="w-3 h-3" />
                          {transport.name}
                        </span>
                      );
                    })}
                  </div>

                  {/* Info */}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-base-content/60">
                      {route.estimatedTime}
                    </span>
                    <span className="font-semibold text-primary">
                      From {formatPrice(route.startingPrice)}
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularRoutes;