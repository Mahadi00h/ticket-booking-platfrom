import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { stats } from '../../data';
import { cn } from '../../utils/cn';

const Stats = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-12 md:py-16 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className={cn(
                'text-center',
                index < stats.length - 1 && 'md:border-r md:border-white/20'
              )}
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
                {inView ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    suffix={stat.suffix}
                  />
                ) : (
                  '0'
                )}
              </div>
              <p className="text-white/80 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;