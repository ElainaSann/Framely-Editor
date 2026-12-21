import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Square, ChevronLeft, ChevronRight, Volume2, Maximize } from 'lucide-react';
import { useStore } from '../../store';
import { formatDuration } from '../../services/media';

export const Preview: React.FC = () => {
  const { currentTime, isPlaying, setCurrentTime, setIsPlaying, currentProject, timeline, media } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [duration, setDuration] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [volume, setVolume] = useState(1);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!currentProject || timeline.length === 0) {
      setDuration(0);
      return;
    }

    const maxEndTime = Math.max(
      ...timeline.map((clip) => clip.startTime + clip.duration)
    );
    setDuration(maxEndTime);
  }, [timeline, currentProject]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#666';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Preview', canvas.width / 2, canvas.height / 2);
      ctx.fillText(`${formatDuration(currentTime)} / ${formatDuration(duration)}`, canvas.width / 2, canvas.height / 2 + 20);

      if (isPlaying) {
        setCurrentTime(Math.min(currentTime + (1 / 30) * playbackSpeed, duration));
      }
    };

    if (isPlaying) {
      animationFrameRef.current = requestAnimationFrame(render);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [currentTime, isPlaying, playbackSpeed, duration, setCurrentTime]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleStop = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleFullscreen = () => {
    canvasRef.current?.requestFullscreen();
  };

  return (
    <div className="bg-dark-panel border-b border-dark-border h-full flex flex-col">
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        width={800}
        height={450}
        className="flex-1 bg-black cursor-crosshair"
      />

      {/* Controls */}
      <div className="border-t border-dark-border p-3 space-y-2">
        {/* Playback controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePlayPause}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <Pause size={16} className="text-blue-400" />
            ) : (
              <Play size={16} className="text-gray-400 hover:text-white" />
            )}
          </button>

          <button
            onClick={handleStop}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title="Stop"
          >
            <Square size={16} className="text-gray-400 hover:text-white" />
          </button>

          <button
            onClick={() => setCurrentTime(Math.max(0, currentTime - 1))}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title="Seek Back"
          >
            <ChevronLeft size={16} className="text-gray-400 hover:text-white" />
          </button>

          <button
            onClick={() => setCurrentTime(Math.min(duration, currentTime + 1))}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title="Seek Forward"
          >
            <ChevronRight size={16} className="text-gray-400 hover:text-white" />
          </button>

          <div className="text-xs text-gray-400">
            {formatDuration(currentTime)} / {formatDuration(duration)}
          </div>

          <div className="flex-1"></div>

          <div className="flex items-center gap-2">
            <Volume2 size={14} className="text-gray-500" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-blue-500"
              title="Volume"
            />
          </div>

          <button
            onClick={handleFullscreen}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title="Fullscreen"
          >
            <Maximize size={16} className="text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Timeline seek bar */}
        <input
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="w-full accent-blue-500"
          step="0.01"
        />

        {/* Playback speed */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Speed:</span>
          <select
            value={playbackSpeed}
            onChange={(e) => setPlaybackSpeed(parseFloat(e.target.value))}
            className="text-xs px-2 py-0.5 bg-dark-bg border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
          >
            <option value="0.5">0.5x</option>
            <option value="0.75">0.75x</option>
            <option value="1">1x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2x</option>
          </select>
        </div>
      </div>
    </div>
  );
};
