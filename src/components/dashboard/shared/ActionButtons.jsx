import { HiEye, HiPencil, HiTrash, HiCheck, HiX, HiDotsVertical } from 'react-icons/hi';
import { Button, Dropdown, Tooltip } from '../../common';
import { cn } from '../../../utils/cn';

const ActionButtons = ({
  onView,
  onEdit,
  onDelete,
  onApprove,
  onReject,
  showView = false,
  showEdit = false,
  showDelete = false,
  showApprove = false,
  showReject = false,
  isLoading = false,
  disabled = false,
  size = 'sm',
  variant = 'icons', // 'icons' | 'buttons' | 'dropdown'
  className,
}) => {
  const actions = [
    { key: 'view', icon: HiEye, label: 'View', onClick: onView, show: showView, color: 'info' },
    { key: 'edit', icon: HiPencil, label: 'Edit', onClick: onEdit, show: showEdit, color: 'warning' },
    { key: 'approve', icon: HiCheck, label: 'Approve', onClick: onApprove, show: showApprove, color: 'success' },
    { key: 'reject', icon: HiX, label: 'Reject', onClick: onReject, show: showReject, color: 'error' },
    { key: 'delete', icon: HiTrash, label: 'Delete', onClick: onDelete, show: showDelete, color: 'error' },
  ].filter((action) => action.show);

  if (actions.length === 0) return null;

  // Dropdown variant
  if (variant === 'dropdown') {
    return (
      <Dropdown
        trigger={
          <button className="btn btn-ghost btn-sm btn-square">
            <HiDotsVertical className="w-5 h-5" />
          </button>
        }
        align="right"
        className={className}
      >
        {actions.map((action) => (
          <Dropdown.Item
            key={action.key}
            onClick={action.onClick}
            disabled={disabled || isLoading}
            className={cn(
              action.color === 'error' && 'text-error hover:bg-error/10'
            )}
          >
            <action.icon className="w-4 h-4 mr-2" />
            {action.label}
          </Dropdown.Item>
        ))}
      </Dropdown>
    );
  }

  // Buttons variant
  if (variant === 'buttons') {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        {actions.map((action) => (
          <Button
            key={action.key}
            variant={action.color === 'error' ? 'error' : action.color === 'success' ? 'success' : 'ghost'}
            size={size}
            onClick={action.onClick}
            disabled={disabled || isLoading}
            leftIcon={<action.icon className="w-4 h-4" />}
          >
            {action.label}
          </Button>
        ))}
      </div>
    );
  }

  // Icons variant (default)
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {actions.map((action) => (
        <Tooltip key={action.key} content={action.label}>
          <button
            onClick={action.onClick}
            disabled={disabled || isLoading}
            className={cn(
              'p-2 rounded-lg transition-colors',
              'hover:bg-base-200 disabled:opacity-50 disabled:cursor-not-allowed',
              action.color === 'error' && 'text-error hover:bg-error/10',
              action.color === 'success' && 'text-success hover:bg-success/10',
              action.color === 'warning' && 'text-warning hover:bg-warning/10',
              action.color === 'info' && 'text-info hover:bg-info/10'
            )}
          >
            <action.icon className="w-5 h-5" />
          </button>
        </Tooltip>
      ))}
    </div>
  );
};

export default ActionButtons;