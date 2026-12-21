import React, { useRef, useState, useEffect } from 'react';
import { Eye, EyeOff, Volume2, VolumeX, Lock, Unlock } from 'lucide-react';
import { useStore } from '../../store';
import { TimelineRuler } from './TimelineRuler';
import { TimelineTrack } from './TimelineTrack';
import { formatDuration } from '../../services/media';

const TRACKS = {
  video: ['V1', 'V2', 'V3'],
  audio: ['A1', 'A2', 'A3'],
};

interface TrackState {
  [key: string]: {
    visible: boolean;
    muted: boolean;
    locked: boolean;
  };
}

export const Timeline: React.FC = () => {
  const { timeline, currentTime, setCurrentTime, zoom, setZoom, setSelectedClipId, duration: projectDuration } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const [trackStates, setTrackStates] = useState<TrackState>({});
  const [isDraggingPlayhead, setIsDraggingPlayhead] = useState(false);

  // Initialize track states
  useEffect(() => {
    const states: TrackState = {};
    [...TRACKS.video, ...TRACKS.audio].forEach((track) => {
      states[track] = { visible: true, muted: false, locked: false };
    });
    setTrackStates(states);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('[data-ignore-playhead]')) return;
    setIsDraggingPlayhead(true);
  };

  useEffect(() => {
    if (!isDraggingPlayhead) return;

    const handleMouseMove = (e: MouseEvent) => {
      const ruler = rulerRef.current;
      if (!ruler) return;

      const rect = ruler.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const time = (x / (ruler.clientWidth * zoom)) * projectDuration;
      setCurrentTime(Math.max(0, Math.min(time, projectDuration)));
    };

    const handleMouseUp = () => {
      setIsDraggingPlayhead(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingPlayhead, zoom, projectDuration, setCurrentTime]);

  const toggleTrackVisibility = (track: string) => {
    setTrackStates((prev) => ({
      ...prev,
      [track]: { ...prev[track], visible: !prev[track].visible },
    }));
  };

  const toggleTrackMute = (track: string) => {
    setTrackStates((prev) => ({
      ...prev,
      [track]: { ...prev[track], muted: !prev[track].muted },
    }));
  };

  const toggleTrackLock = (track: string) => {
    setTrackStates((prev) => ({
      ...prev,
      [track]: { ...prev[track], locked: !prev[track].locked },
    }));
  };

  return (
    <div className="bg-dark-bg border-t border-dark-border h-full flex flex-col">
      {/* Controls */}
      <div className="border-b border-dark-border p-2 flex items-center gap-3">
        <div className="text-xs text-gray-400">Zoom:</div>
        <input
          type="range"
          min="0.1"
          max="10"
          step="0.1"
          value={zoom}
          onChange={(e) => setZoom(parseFloat(e.target.value))}
          className="w-32 accent-blue-500"
        />
        <span className="text-xs text-gray-400">{(zoom * 100).toFixed(0)}%</span>

        <div className="flex-1"></div>

        <div className="text-xs text-gray-400">
          {formatDuration(currentTime)} / {formatDuration(projectDuration)}
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-hidden flex">
        {/* Track labels */}
        <div className="w-32 border-r border-dark-border overflow-y-auto">
          {[...TRACKS.video, ...TRACKS.audio].map((track) => (
            <div
              key={track}
              className="h-16 border-b border-dark-border px-2 py-1 flex flex-col justify-between bg-dark-panel"
            >
              <div className="text-xs font-semibold text-gray-300">{track}</div>
              <div className="flex gap-1">
                <button
                  onClick={() => toggleTrackVisibility(track)}
                  className="p-0.5 hover:bg-dark-border rounded transition-colors"
                  title={trackStates[track]?.visible ? 'Hide' : 'Show'}
                >
                  {trackStates[track]?.visible ? (
                    <Eye size={12} className="text-gray-400" />
                  ) : (
                    <EyeOff size={12} className="text-gray-500" />
                  )}
                </button>

                {track.startsWith('A') && (
                  <button
                    onClick={() => toggleTrackMute(track)}
                    className="p-0.5 hover:bg-dark-border rounded transition-colors"
                    title={trackStates[track]?.muted ? 'Unmute' : 'Mute'}
                  >
                    {trackStates[track]?.muted ? (
                      <VolumeX size={12} className="text-gray-500" />
                    ) : (
                      <Volume2 size={12} className="text-gray-400" />
                    )}
                  </button>
                )}

                <button
                  onClick={() => toggleTrackLock(track)}
                  className="p-0.5 hover:bg-dark-border rounded transition-colors ml-auto"
                  title={trackStates[track]?.locked ? 'Unlock' : 'Lock'}
                >
                  {trackStates[track]?.locked ? (
                    <Lock size={12} className="text-gray-500" />
                  ) : (
                    <Unlock size={12} className="text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline content */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-x-auto overflow-y-auto"
          onMouseDown={handleMouseDown}
        >
          <div style={{ width: `${projectDuration * 100 * zoom}px` }}>
            {/* Ruler */}
            <div
              ref={rulerRef}
              className="sticky top-0 bg-dark-panel border-b border-dark-border h-6 flex items-center"
              style={{ width: `${projectDuration * 100 * zoom}px` }}
            >
              <TimelineRuler duration={projectDuration} zoom={zoom} />

              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-red-500 cursor-col-resize pointer-events-none"
                style={{
                  left: `${(currentTime / projectDuration) * 100 * zoom}%`,
                }}
              />
            </div>

            {/* Tracks */}
            {[...TRACKS.video, ...TRACKS.audio].map((track, index) => (
              <TimelineTrack
                key={track}
                track={track}
                clips={timeline.filter(
                  (c) =>
                    c.trackType === (track.startsWith('V') ? 'video' : 'audio') &&
                    c.trackIndex === TRACKS[track.startsWith('V') ? 'video' : 'audio'].indexOf(track)
                )}
                zoom={zoom}
                duration={projectDuration}
                isVisible={trackStates[track]?.visible ?? true}
                isLocked={trackStates[track]?.locked ?? false}
                onSelectClip={setSelectedClipId}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
