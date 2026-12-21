import React from 'react';
import { useStore } from '../../store';

export const PropertiesPanel: React.FC = () => {
  const { selectedClipId, timeline, updateClip } = useStore();

  const selectedClip = selectedClipId ? timeline.find((c) => c.id === selectedClipId) : null;

  if (!selectedClip) {
    return (
      <div className="bg-dark-bg border-l border-dark-border h-full p-4 overflow-y-auto flex items-center justify-center">
        <div className="text-xs text-gray-500 text-center">
          Select a clip to view properties
        </div>
      </div>
    );
  }

  const handleUpdate = (key: string, value: any) => {
    updateClip(selectedClip.id, { [key]: value });
  };

  return (
    <div className="bg-dark-bg border-l border-dark-border h-full p-3 overflow-y-auto">
      <div className="text-xs font-semibold text-gray-300 mb-4">Clip Properties</div>

      {/* Position */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Position (s)</label>
        <input
          type="number"
          value={selectedClip.startTime}
          onChange={(e) => handleUpdate('startTime', parseFloat(e.target.value))}
          step="0.01"
          className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
        />
      </div>

      {/* Duration */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Duration (s)</label>
        <input
          type="number"
          value={selectedClip.duration}
          onChange={(e) => handleUpdate('duration', parseFloat(e.target.value))}
          step="0.01"
          className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
        />
      </div>

      {/* Playback Speed */}
      <div className="mb-3">
        <label className="text-xs text-gray-400 block mb-1">Playback Speed</label>
        <input
          type="number"
          value={selectedClip.speed}
          onChange={(e) => handleUpdate('speed', parseFloat(e.target.value))}
          min="0.5"
          max="2"
          step="0.1"
          className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
        />
      </div>

      {selectedClip.trackType === 'video' && (
        <>
          <div className="border-t border-dark-border my-3 pt-3">
            <div className="text-xs font-semibold text-gray-300 mb-3">Video</div>
          </div>

          {/* Opacity */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">
              Opacity: {((selectedClip.opacity ?? 1) * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={selectedClip.opacity ?? 1}
              onChange={(e) => handleUpdate('opacity', parseFloat(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>

          {/* Rotation */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">Rotation (°)</label>
            <input
              type="number"
              value={selectedClip.rotation ?? 0}
              onChange={(e) => handleUpdate('rotation', parseFloat(e.target.value))}
              className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
            />
          </div>

          {/* Scale X */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">Scale X</label>
            <input
              type="number"
              value={selectedClip.scaleX ?? 1}
              onChange={(e) => handleUpdate('scaleX', parseFloat(e.target.value))}
              step="0.1"
              className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
            />
          </div>

          {/* Scale Y */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">Scale Y</label>
            <input
              type="number"
              value={selectedClip.scaleY ?? 1}
              onChange={(e) => handleUpdate('scaleY', parseFloat(e.target.value))}
              step="0.1"
              className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
            />
          </div>

          {/* Offset X */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">Offset X (px)</label>
            <input
              type="number"
              value={selectedClip.offsetX ?? 0}
              onChange={(e) => handleUpdate('offsetX', parseFloat(e.target.value))}
              step="1"
              className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
            />
          </div>

          {/* Offset Y */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">Offset Y (px)</label>
            <input
              type="number"
              value={selectedClip.offsetY ?? 0}
              onChange={(e) => handleUpdate('offsetY', parseFloat(e.target.value))}
              step="1"
              className="w-full text-xs px-2 py-1 bg-dark-panel border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
            />
          </div>
        </>
      )}

      {selectedClip.trackType === 'audio' && (
        <>
          <div className="border-t border-dark-border my-3 pt-3">
            <div className="text-xs font-semibold text-gray-300 mb-3">Audio</div>
          </div>

          {/* Volume */}
          <div className="mb-3">
            <label className="text-xs text-gray-400 block mb-1">
              Volume: {((selectedClip.volume ?? 1) * 100).toFixed(0)}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={selectedClip.volume ?? 1}
              onChange={(e) => handleUpdate('volume', parseFloat(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
        </>
      )}
    </div>
  );
};
