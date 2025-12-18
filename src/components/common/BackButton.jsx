import { useNavigate } from 'react-router-dom';
import { HiArrowLeft } from 'react-icons/hi';
import { cn } from '../../utils/cn';

const BackButton = ({ to, label = 'Back', className }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
    } else {
      navigate(-1);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        'inline-flex items-center gap-2 text-base-content/70 hover:text-base-content transition-colors',
        className
      )}
    >
      <HiArrowLeft className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );
};

export default BackButton;