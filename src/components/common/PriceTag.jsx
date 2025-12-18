import { cn } from '../../utils/cn';
import { formatPrice } from '../../utils/formatters';

const PriceTag = ({
  price,
  originalPrice,
  size = 'md',
  className,
}) => {
  const sizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const hasDiscount = originalPrice && originalPrice > price;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className={cn('font-bold text-primary', sizes[size])}>
        {formatPrice(price)}
      </span>

      {hasDiscount && (
        <span className="text-sm text-base-content/50 line-through">
          {formatPrice(originalPrice)}
        </span>
      )}
    </div>
  );
};

export default PriceTag;