import { useState } from 'react';
import { cn } from '../../utils/cn';

const Tooltip = ({
  children,
  content,
  position = 'top',
  className,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const positions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  const arrows = {
    top: 'top-full left-1/2 -translate-x-1/2 border-t-base-content',
    bottom: 'bottom-full left-1/2 -translate-x-1/2 border-b-base-content',
    left: 'left-full top-1/2 -translate-y-1/2 border-l-base-content',
    right: 'right-full top-1/2 -translate-y-1/2 border-r-base-content',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}

      {isVisible && content && (
        <div
          className={cn(
            'absolute z-50 px-2 py-1 text-xs font-medium text-base-100 bg-base-content rounded whitespace-nowrap animate-fade-in',
            positions[position],
            className
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;