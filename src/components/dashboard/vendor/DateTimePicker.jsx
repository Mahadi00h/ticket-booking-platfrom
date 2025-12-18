import { Input } from '../../common';
import { getMinDate } from '../../../utils/dateUtils';
import { cn } from '../../../utils/cn';

const DateTimePicker = ({
  dateValue,
  timeValue,
  onDateChange,
  onTimeChange,
  dateError,
  timeError,
  minDate,
  className,
}) => {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-2 gap-4', className)}>
      <Input
        label="Departure Date"
        type="date"
        value={dateValue}
        onChange={(e) => onDateChange(e.target.value)}
        min={minDate || getMinDate()}
        error={dateError}
      />
      <Input
        label="Departure Time"
        type="time"
        value={timeValue}
        onChange={(e) => onTimeChange(e.target.value)}
        error={timeError}
      />
    </div>
  );
};

export default DateTimePicker;