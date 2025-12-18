import { BreadCrumb } from '../../layout';
import { cn } from '../../../utils/cn';

const DashboardHeader = ({
  title,
  subtitle,
  breadcrumbs,
  actions,
  className,
}) => {
  return (
    <div className={cn('mb-6 md:mb-8', className)}>
      {/* Breadcrumb */}
      {breadcrumbs && (
        <BreadCrumb items={breadcrumbs} className="mb-4" />
      )}

      {/* Header Content */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-base-content font-heading">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-base-content/60">{subtitle}</p>
          )}
        </div>

        {/* Actions */}
        {actions && (
          <div className="flex items-center gap-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHeader;