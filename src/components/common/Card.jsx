import { cn } from '../../utils/cn';

const Card = ({
  children,
  className,
  hover = false,
  padding = 'md',
  ...props
}) => {
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8',
  };

  return (
    <div
      className={cn(
        'bg-base-100 rounded-xl border border-base-300 shadow-sm',
        hover && 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className }) => (
  <div className={cn('mb-4', className)}>{children}</div>
);

const CardTitle = ({ children, className }) => (
  <h3 className={cn('text-lg font-semibold text-base-content', className)}>
    {children}
  </h3>
);

const CardDescription = ({ children, className }) => (
  <p className={cn('text-sm text-base-content/60', className)}>{children}</p>
);

const CardContent = ({ children, className }) => (
  <div className={cn('', className)}>{children}</div>
);

const CardFooter = ({ children, className }) => (
  <div className={cn('mt-4 pt-4 border-t border-base-300', className)}>
    {children}
  </div>
);

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;