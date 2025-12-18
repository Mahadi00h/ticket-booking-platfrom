import { HiMail, HiCalendar, HiShieldCheck, HiExclamation } from 'react-icons/hi';
import { Card, Avatar, Badge, Button } from '../../common';
import { formatDate, formatUserRole } from '../../../utils/formatters';
import FraudBadge from './FraudBadge';

const UserCard = ({
  user,
  onMakeAdmin,
  onMakeVendor,
  onMarkFraud,
  isUpdating = false,
}) => {
  const {
    _id,
    name,
    email,
    photoURL,
    role,
    status,
    isFraud,
    createdAt,
  } = user;

  const roleInfo = formatUserRole(role);

  return (
    <Card className="text-center">
      {/* Avatar */}
      <div className="flex justify-center mb-4">
        <Avatar
          src={photoURL}
          name={name}
          size="xl"
        />
      </div>

      {/* Name & Role */}
      <h3 className="font-semibold text-base-content mb-1">{name}</h3>
      <div className="flex items-center justify-center gap-2 mb-4">
        <Badge variant={roleInfo.color}>{roleInfo.label}</Badge>
        {isFraud && <FraudBadge />}
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm text-base-content/70">
        <div className="flex items-center justify-center gap-2">
          <HiMail className="w-4 h-4" />
          <span className="truncate">{email}</span>
        </div>
        <div className="flex items-center justify-center gap-2">
          <HiCalendar className="w-4 h-4" />
          <span>Joined {formatDate(createdAt, 'MMM yyyy')}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 pt-4 border-t border-base-300 space-y-2">
        {role !== 'admin' && (
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => onMakeAdmin(_id)}
            disabled={isUpdating}
            leftIcon={<HiShieldCheck className="w-4 h-4" />}
          >
            Make Admin
          </Button>
        )}
        {role !== 'vendor' && (
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => onMakeVendor(_id)}
            disabled={isUpdating}
          >
            Make Vendor
          </Button>
        )}
        {role === 'vendor' && (
          <Button
            variant={isFraud ? 'success' : 'error'}
            size="sm"
            fullWidth
            onClick={() => onMarkFraud(_id, !isFraud)}
            disabled={isUpdating}
            leftIcon={<HiExclamation className="w-4 h-4" />}
          >
            {isFraud ? 'Remove Fraud' : 'Mark Fraud'}
          </Button>
        )}
      </div>
    </Card>
  );
};

export default UserCard;