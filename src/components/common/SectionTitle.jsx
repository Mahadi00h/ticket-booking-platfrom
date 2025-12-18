import { cn } from '../../utils/cn';

const SectionTitle = ({
  title,
  subtitle,
  align = 'center',
  className,
}) => {
  const alignments = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  };

  return (
    <div className={cn('mb-8 md:mb-12', alignments[align], className)}>
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-base-content font-heading">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 md:mt-3 text-base md:text-lg text-base-content/60 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;