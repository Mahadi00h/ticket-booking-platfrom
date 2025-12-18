import { perksData } from '../../../data/perksData';
import { cn } from '../../../utils/cn';

const PerksSelector = ({ selectedPerks = [], onChange }) => {
  const handleToggle = (perkId) => {
    if (selectedPerks.includes(perkId)) {
      onChange(selectedPerks.filter((id) => id !== perkId));
    } else {
      onChange([...selectedPerks, perkId]);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {perksData.map((perk) => {
        const Icon = perk.icon;
        const isSelected = selectedPerks.includes(perk.id);

        return (
          <button
            key={perk.id}
            type="button"
            onClick={() => handleToggle(perk.id)}
            className={cn(
              'flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all duration-200',
              isSelected
                ? 'border-primary bg-primary/10'
                : 'border-base-300 hover:border-primary/50 hover:bg-base-200'
            )}
          >
            <div
              className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center',
                isSelected ? 'bg-primary/20' : 'bg-base-200'
              )}
            >
              <Icon
                className={cn(
                  'w-5 h-5',
                  isSelected ? 'text-primary' : perk.color
                )}
              />
            </div>
            <span
              className={cn(
                'text-xs font-medium text-center',
                isSelected ? 'text-primary' : 'text-base-content/70'
              )}
            >
              {perk.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default PerksSelector;