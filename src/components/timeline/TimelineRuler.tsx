import React from 'react';
import { formatDuration } from '../../services/media';

interface TimelineRulerProps {
  duration: number;
  zoom: number;
}

export const TimelineRuler: React.FC<TimelineRulerProps> = ({ duration, zoom }) => {
  const getTickSpacing = () => {
    const baseSpacing = 50;
    const spacing = baseSpacing * zoom;

    if (spacing > 100) return 1;
    if (spacing > 50) return 2;
    if (spacing > 25) return 5;
    return 10;
  };

  const tickSpacing = getTickSpacing();
  const ticks = [];

  for (let i = 0; i <= duration; i += tickSpacing) {
    ticks.push(i);
  }

  return (
    <div className="relative w-full h-full">
      {ticks.map((tick) => (
        <div
          key={tick}
          className="absolute top-0 bottom-0 flex items-end justify-center"
          style={{
            left: `${(tick / duration) * 100}%`,
            width: '1px',
          }}
        >
          <div className="text-xs text-gray-500 mb-1 ml-2">
            {formatDuration(tick)}
          </div>
          <div className="w-px h-3 bg-dark-border"></div>
        </div>
      ))}
    </div>
  );
};
