import { MediaItem } from '../types';

export const generateVideoThumbnail = async (blob: Blob): Promise<string> => {
  return new Promise((resolve) => {
    const video = document.createElement('video');
    const url = URL.createObjectURL(blob);
    video.src = url;
    video.crossOrigin = 'anonymous';

    video.onloadedmetadata = () => {
      video.currentTime = 0;
    };

    video.onseeked = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 90;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, 160, 90);
      }
      const thumbnail = canvas.toDataURL('image/jpeg');
      URL.revokeObjectURL(url);
      resolve(thumbnail);
    };
  });
};

export const generateImageThumbnail = async (blob: Blob): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.src = url;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 160;
      canvas.height = 90;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const scale = Math.max(160 / img.width, 90 / img.height);
        const x = (160 - img.width * scale) / 2;
        const y = (90 - img.height * scale) / 2;
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
      const thumbnail = canvas.toDataURL('image/jpeg');
      URL.revokeObjectURL(url);
      resolve(thumbnail);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve('');
    };
  });
};

export const getMediaDuration = async (blob: Blob): Promise<number> => {
  return new Promise((resolve) => {
    const audio = new Audio();
    const video = document.createElement('video');
    const url = URL.createObjectURL(blob);

    const handleMetadata = () => {
      const duration = isNaN(audio.duration) ? video.duration : audio.duration;
      URL.revokeObjectURL(url);
      resolve(isNaN(duration) ? 0 : duration);
    };

    audio.src = url;
    video.src = url;

    audio.onloadedmetadata = handleMetadata;
    video.onloadedmetadata = handleMetadata;

    setTimeout(() => {
      URL.revokeObjectURL(url);
      resolve(0);
    }, 5000);
  });
};

export const createMediaItem = async (blob: Blob, name: string, type: 'video' | 'audio' | 'image'): Promise<MediaItem> => {
  const url = URL.createObjectURL(blob);
  const duration = type !== 'image' ? await getMediaDuration(blob) : 0;
  const thumbnail = type === 'video' ? await generateVideoThumbnail(blob) : type === 'image' ? await generateImageThumbnail(blob) : undefined;

  return {
    id: `media_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name,
    type,
    duration,
    blob,
    thumbnail,
    url,
  };
};

export const formatDuration = (seconds: number): string => {
  if (isNaN(seconds) || !isFinite(seconds)) {
    return '0:00';
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};
