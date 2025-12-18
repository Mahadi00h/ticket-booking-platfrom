import { HiExclamation } from 'react-icons/hi';
import { Tooltip } from '../../common';

const FraudBadge = ({ className }) => {
  return (
    <Tooltip content="This vendor is marked as fraudulent">
      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-error/10 text-error rounded-full text-xs font-medium">
        <HiExclamation className="w-3 h-3" />
        Fraud
      </span>
    </Tooltip>
  );
};

export default FraudBadge;