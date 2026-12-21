import React, { useState } from 'react';
import { TimelineClip } from '../../types';
import { TimelineClipBlock } from './TimelineClipBlock';

interface TimelineTrackProps {
  track: string;
  clips: TimelineClip[];
  zoom: number;
  duration: number;
  isVisible: boolean;
  isLocked: boolean;
  onSelectClip: (id: string | null) => void;
}

export const TimelineTrack: React.FC<TimelineTrackProps> = ({
  clips,
  zoom,
  duration,
  isVisible,
  isLocked,
  onSelectClip,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [draggedClip, setDraggedClip] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  if (!isVisible) {
    return <div className="h-16 border-b border-dark-border bg-dark-bg opacity-50" />;
  }

  return (
    <div
      className="h-16 border-b border-dark-border bg-dark-bg relative overflow-hidden hover:bg-dark-panel/50 transition-colors"
      onMouseMove={(e) => {
        if (!isDragging || !draggedClip || isLocked) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        // Calculate time position for future drag implementation
        const _time = (x / (rect.width * zoom)) * duration - dragOffset;

        onSelectClip(draggedClip);
      }}
      onMouseUp={() => {
        setIsDragging(false);
        setDraggedClip(null);
      }}
      onMouseLeave={() => {
        setIsDragging(false);
        setDraggedClip(null);
      }}
    >
      {/* Grid lines */}
      {Array.from({ length: Math.ceil(duration) + 1 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 bottom-0 w-px bg-dark-border/20"
          style={{
            left: `${((i * 100) / duration) * zoom}%`,
          }}
        />
      ))}

      {/* Clips */}
      {clips.map((clip) => (
        <TimelineClipBlock
          key={clip.id}
          clip={clip}
          zoom={zoom}
          duration={duration}
          isLocked={isLocked}
          onSelect={() => onSelectClip(clip.id)}
          onDragStart={(offset) => {
            setIsDragging(true);
            setDraggedClip(clip.id);
            setDragOffset(offset);
          }}
          onDragEnd={() => {
            setIsDragging(false);
            setDraggedClip(null);
          }}
        />
      ))}
    </div>
  );
};
