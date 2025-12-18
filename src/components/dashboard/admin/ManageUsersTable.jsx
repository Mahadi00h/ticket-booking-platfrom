import { HiShieldCheck, HiUserGroup, HiExclamation } from 'react-icons/hi';
import { Avatar, Badge, Button, Tooltip } from '../../common';
import { DataTable } from '../shared';
import { formatDate, formatUserRole } from '../../../utils/formatters';
import RoleSelector from './RoleSelector';
import FraudBadge from './FraudBadge';
import { cn } from '../../../utils/cn';

const ManageUsersTable = ({
  users,
  isLoading,
  onRoleChange,
  onMarkFraud,
  updatingRoleId,
  markingFraudId,
  pagination,
}) => {
  const columns = [
    {
      key: 'user',
      label: 'User',
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Avatar
            src={row.photoURL}
            name={row.name}
            size="md"
          />
          <div>
            <p className="font-medium text-base-content">{row.name}</p>
            <p className="text-xs text-base-content/60">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Role',
      render: (value) => {
        const role = formatUserRole(value);
        return <Badge variant={role.color}>{role.label}</Badge>;
      },
    },
    {
      key: 'status',
      label: 'Status',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <Badge variant={value === 'active' ? 'success' : 'warning'}>
            {value || 'Active'}
          </Badge>
          {row.isFraud && <FraudBadge />}
        </div>
      ),
    },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (value) => (
        <span className="text-sm text-base-content/70">
          {formatDate(value, 'MMM dd, yyyy')}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-2">
          {/* Role Selector */}
          <RoleSelector
            currentRole={row.role}
            userId={row._id}
            onRoleChange={onRoleChange}
            isLoading={updatingRoleId === row._id}
            disabled={updatingRoleId || markingFraudId}
          />

          {/* Mark as Fraud (only for vendors) */}
          {row.role === 'vendor' && (
            <Tooltip content={row.isFraud ? 'Unmark Fraud' : 'Mark as Fraud'}>
              <button
                onClick={() => onMarkFraud(row._id, !row.isFraud)}
                disabled={markingFraudId === row._id || updatingRoleId}
                className={cn(
                  'p-2 rounded-lg transition-colors',
                  row.isFraud
                    ? 'text-success hover:bg-success/10'
                    : 'text-error hover:bg-error/10',
                  'disabled:opacity-50 disabled:cursor-not-allowed'
                )}
              >
                <HiExclamation className="w-5 h-5" />
              </button>
            </Tooltip>
          )}
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={users}
      isLoading={isLoading}
      emptyTitle="No users found"
      emptyDescription="There are no users to manage."
      pagination={pagination}
    />
  );
};

export default ManageUsersTable;