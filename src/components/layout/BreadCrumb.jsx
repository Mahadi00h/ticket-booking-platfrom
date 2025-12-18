import { Link, useLocation } from 'react-router-dom';
import { HiChevronRight, HiHome } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const BreadCrumb = ({ items, className }) => {
  const location = useLocation();

  // Auto-generate breadcrumbs from path if items not provided
  const generateBreadcrumbs = () => {
    if (items) return items;

    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Home', path: '/' }];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const label = segment
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      breadcrumbs.push({
        label,
        path: index === pathSegments.length - 1 ? null : currentPath,
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <nav className={cn('flex items-center text-sm', className)}>
      {breadcrumbs.map((crumb, index) => (
        <div key={index} className="flex items-center">
          {index > 0 && (
            <HiChevronRight className="w-4 h-4 mx-2 text-base-content/40" />
          )}
          
          {crumb.path ? (
            <Link
              to={crumb.path}
              className="flex items-center gap-1 text-base-content/60 hover:text-primary transition-colors"
            >
              {index === 0 && <HiHome className="w-4 h-4" />}
              {crumb.label}
            </Link>
          ) : (
            <span className="text-base-content font-medium">
              {crumb.label}
            </span>
          )}
        </div>
      ))}
    </nav>
  );
};

export default BreadCrumb;