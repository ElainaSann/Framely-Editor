export interface MediaItem {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'image';
  duration: number;
  blob: Blob;
  thumbnail?: string;
  url: string;
}

export interface TimelineClip {
  id: string;
  mediaId: string;
  trackType: 'video' | 'audio';
  trackIndex: number;
  startTime: number;
  duration: number;
  position: number;
  speed: number;
  volume?: number;
  opacity?: number;
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
  offsetX?: number;
  offsetY?: number;
}

export interface TextOverlay {
  id: string;
  text: string;
  startTime: number;
  duration: number;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontFamily: string;
  opacity: number;
}

export interface Project {
  id: string;
  name: string;
  createdAt: number;
  modifiedAt: number;
  width: number;
  height: number;
  fps: number;
  duration: number;
}

export interface EditorState {
  currentProject: Project | null;
  timeline: TimelineClip[];
  textOverlays: TextOverlay[];
  selectedClipId: string | null;
  currentTime: number;
  isPlaying: boolean;
  zoom: number;
}
