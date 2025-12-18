import { getPerksByIds } from '../../data/perksData';
import { Tooltip } from '../common';
import { cn } from '../../utils/cn';

const PerksDisplay = ({ perks = [], max = 4, size = 'sm', className }) => {
  const perkItems = getPerksByIds(perks);
  const displayPerks = perkItems.slice(0, max);
  const remainingCount = perkItems.length - max;

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
  };

  const containerSizes = {
    xs: 'w-6 h-6',
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
  };

  if (perkItems.length === 0) {
    return null;
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {displayPerks.map((perk) => {
        const Icon = perk.icon;
        return (
          <Tooltip key={perk.id} content={perk.label}>
            <div
              className={cn(
                'rounded-lg bg-base-200 flex items-center justify-center',
                containerSizes[size]
              )}
            >
              <Icon className={cn(iconSizes[size], perk.color)} />
            </div>
          </Tooltip>
        );
      })}
      {remainingCount > 0 && (
        <Tooltip
          content={perkItems
            .slice(max)
            .map((p) => p.name)
            .join(', ')}
        >
          <div
            className={cn(
              'rounded-lg bg-base-200 flex items-center justify-center text-xs font-medium text-base-content/60',
              containerSizes[size]
            )}
          >
            +{remainingCount}
          </div>
        </Tooltip>
      )}
    </div>
  );
};

export default PerksDisplay;