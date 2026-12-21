import React, { useRef, useState } from 'react';
import { Plus, Grid3x3, List, Search, Film, Music, Image as ImageIcon } from 'lucide-react';
import { useStore } from '../../store';
import { createMediaItem } from '../../services/media';
import { MediaThumbnail } from './MediaThumbnail';

export const MediaBrowser: React.FC = () => {
  const { media, addMedia, removeMedia } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const handleImport = async (type: 'video' | 'audio' | 'image') => {
    if (fileInputRef.current) {
      fileInputRef.current.accept =
        type === 'video'
          ? 'video/*'
          : type === 'audio'
          ? 'audio/*'
          : 'image/*';
      fileInputRef.current.onchange = async (e) => {
        const files = (e.target as HTMLInputElement).files;
        if (files) {
          for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const mediaItem = await createMediaItem(file, file.name, type);
            addMedia(mediaItem);
          }
        }
      };
      fileInputRef.current.click();
    }
  };

  const filteredMedia = media.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-dark-bg border-r border-dark-border h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-dark-border p-3">
        <div className="text-xs font-semibold text-gray-300 mb-3">Media Library</div>

        {/* Import buttons */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <button
            onClick={() => handleImport('video')}
            className="text-xs px-2 py-1.5 bg-dark-panel hover:bg-dark-border rounded border border-dark-border transition-colors flex items-center justify-center gap-1"
          >
            <Film size={12} />
            Video
          </button>
          <button
            onClick={() => handleImport('audio')}
            className="text-xs px-2 py-1.5 bg-dark-panel hover:bg-dark-border rounded border border-dark-border transition-colors flex items-center justify-center gap-1"
          >
            <Music size={12} />
            Audio
          </button>
          <button
            onClick={() => handleImport('image')}
            className="text-xs px-2 py-1.5 bg-dark-panel hover:bg-dark-border rounded border border-dark-border transition-colors flex items-center justify-center gap-1"
          >
            <ImageIcon size={12} />
            Image
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-2">
          <Search size={12} className="absolute left-2 top-2 text-gray-500" />
          <input
            type="text"
            placeholder="Search media..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs pl-6 pr-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300 placeholder-gray-500"
          />
        </div>

        {/* View mode toggle */}
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex-1 p-1 rounded text-xs transition-colors ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white'
                : 'bg-dark-panel hover:bg-dark-border text-gray-400'
            }`}
          >
            <Grid3x3 size={12} className="mx-auto" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex-1 p-1 rounded text-xs transition-colors ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-dark-panel hover:bg-dark-border text-gray-400'
            }`}
          >
            <List size={12} className="mx-auto" />
          </button>
        </div>
      </div>

      {/* Media List */}
      <div className="flex-1 overflow-y-auto">
        {filteredMedia.length === 0 ? (
          <div className="p-4 text-xs text-gray-500 text-center">
            No media imported yet
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-2 p-2">
            {filteredMedia.map((m) => (
              <MediaThumbnail
                key={m.id}
                media={m}
                onRemove={removeMedia}
              />
            ))}
          </div>
        ) : (
          <div className="divide-y divide-dark-border">
            {filteredMedia.map((m) => (
              <div
                key={m.id}
                className="p-2 hover:bg-dark-panel flex items-start gap-2 group cursor-pointer"
              >
                {m.thumbnail && (
                  <img
                    src={m.thumbnail}
                    alt={m.name}
                    className="w-10 h-10 rounded flex-shrink-0 object-cover"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-gray-300 truncate">{m.name}</div>
                  <div className="text-xs text-gray-500">
                    {m.type === 'image' ? 'Image' : `${m.duration.toFixed(1)}s`}
                  </div>
                </div>
                <button
                  onClick={() => removeMedia(m.id)}
                  className="text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        style={{ display: 'none' }}
        multiple
      />
    </div>
  );
};
