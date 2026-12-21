import React, { useState, useRef } from 'react';
import { TimelineClip } from '../../types';
import { X } from 'lucide-react';

interface TimelineClipBlockProps {
  clip: TimelineClip;
  zoom: number;
  duration: number;
  isLocked: boolean;
  onSelect: () => void;
  onDragStart: (offset: number) => void;
  onDragEnd: () => void;
}

export const TimelineClipBlock: React.FC<TimelineClipBlockProps> = ({
  clip,
  zoom,
  duration,
  isLocked,
  onSelect,
  onDragStart,
  onDragEnd,
}) => {
  const [isResizingLeft, setIsResizingLeft] = useState(false);
  const [isResizingRight, setIsResizingRight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const blockRef = useRef<HTMLDivElement>(null);

  const left = (clip.startTime / duration) * 100 * zoom;
  const width = (clip.duration / duration) * 100 * zoom;

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isLocked) return;
    e.preventDefault();

    if ((e.target as HTMLElement).closest('[data-resize-left]')) {
      setIsResizingLeft(true);
      return;
    }

    if ((e.target as HTMLElement).closest('[data-resize-right]')) {
      setIsResizingRight(true);
      return;
    }

    onSelect();
    setIsDragging(true);
    onDragStart(clip.startTime);
  };

  React.useEffect(() => {
    if (!isDragging && !isResizingLeft && !isResizingRight) return;

    const handleMouseMove = (e: MouseEvent) => {
      const container = blockRef.current?.parentElement;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const delta = (x / (rect.width * zoom)) * duration;

      if (isDragging) {
        const newStartTime = Math.max(0, delta);
        (blockRef.current as any)._pendingStartTime = newStartTime;
      } else if (isResizingLeft) {
        const newStartTime = Math.max(0, delta);
        const timeDiff = clip.startTime - newStartTime;
        (blockRef.current as any)._pendingStartTime = newStartTime;
        (blockRef.current as any)._pendingDuration = clip.duration + timeDiff;
      } else if (isResizingRight) {
        const newEndTime = Math.min(duration, delta);
        const newDuration = newEndTime - clip.startTime;
        (blockRef.current as any)._pendingDuration = Math.max(0.1, newDuration);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizingLeft(false);
      setIsResizingRight(false);
      onDragEnd();
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizingLeft, isResizingRight, clip, duration, zoom, onDragEnd]);

  const bgColor = clip.trackType === 'video' ? 'bg-blue-700' : 'bg-green-700';

  return (
    <div
      ref={blockRef}
      className={`absolute top-1 bottom-1 rounded border ${bgColor} border-blue-600 cursor-move group select-none`}
      style={{
        left: `${left}%`,
        width: `${Math.max(width, 20)}px`,
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Clip content */}
      <div className="w-full h-full px-2 py-1 overflow-hidden flex flex-col justify-between">
        <div className="text-xs text-white truncate font-semibold">
          Clip {clip.id.slice(-4)}
        </div>
        <div className="text-xs text-white/80 truncate">
          {clip.duration.toFixed(2)}s
        </div>
      </div>

      {/* Resize handles */}
      {!isLocked && (
        <>
          <div
            data-resize-left
            className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500 opacity-0 group-hover:opacity-100 cursor-col-resize transition-opacity"
          />
          <div
            data-resize-right
            className="absolute right-0 top-0 bottom-0 w-1.5 bg-blue-500 opacity-0 group-hover:opacity-100 cursor-col-resize transition-opacity"
          />
        </>
      )}

      {/* Delete button */}
      <button
        className="absolute -top-2 -right-2 p-0.5 bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-full hover:bg-red-700"
        onClick={(e) => {
          e.stopPropagation();
          onDragEnd();
        }}
        title="Delete clip"
      >
        <X size={10} />
      </button>
    </div>
  );
};
