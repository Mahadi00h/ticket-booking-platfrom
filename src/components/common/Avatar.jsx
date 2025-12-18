import { cn } from '../../utils/cn';
import { getInitials } from '../../utils/helpers';

const Avatar = ({
  src,
  alt = 'Avatar',
  name,
  size = 'md',
  className,
  ...props
}) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl',
  };

  const initials = name ? getInitials(name) : '?';

  return (
    <div className={cn('avatar', !src && 'placeholder')}>
      <div
        className={cn(
          'rounded-full',
          sizes[size],
          !src && 'bg-primary text-primary-content',
          className
        )}
        {...props}
      >
        {src ? (
          <img src={src} alt={alt} className="object-cover" />
        ) : (
          <span className="flex items-center justify-center w-full h-full font-medium">
            {initials}
          </span>
        )}
      </div>
    </div>
  );
};

export default Avatar;