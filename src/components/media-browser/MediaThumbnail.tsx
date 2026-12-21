import React from 'react';
import { X } from 'lucide-react';
import { MediaItem } from '../../types';
import { formatDuration } from '../../services/media';

interface MediaThumbnailProps {
  media: MediaItem;
  onRemove: (id: string) => void;
}

export const MediaThumbnail: React.FC<MediaThumbnailProps> = ({ media, onRemove }) => {
  return (
    <div className="relative group cursor-pointer rounded overflow-hidden bg-dark-panel border border-dark-border hover:border-blue-500 transition-colors">
      {media.thumbnail ? (
        <img
          src={media.thumbnail}
          alt={media.name}
          className="w-full aspect-video object-cover"
        />
      ) : (
        <div className="w-full aspect-video bg-dark-bg flex items-center justify-center">
          <span className="text-xs text-gray-500">No Preview</span>
        </div>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2">
        <div>
          <div className="text-xs text-white truncate">{media.name}</div>
          {media.duration > 0 && (
            <div className="text-xs text-gray-300">{formatDuration(media.duration)}</div>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(media.id);
          }}
          className="p-1 bg-red-600 hover:bg-red-700 rounded transition-colors"
        >
          <X size={12} />
        </button>
      </div>

      {/* Duration badge */}
      {media.duration > 0 && (
        <div className="absolute bottom-1 left-1 text-xs bg-black/70 text-white px-1 rounded">
          {formatDuration(media.duration)}
        </div>
      )}
    </div>
  );
};
