import { create } from 'zustand';
import { EditorState, Project, MediaItem, TimelineClip, TextOverlay } from './types';

interface StoreState extends EditorState {
  media: MediaItem[];
  history: Array<{ timeline: TimelineClip[]; textOverlays: TextOverlay[] }>;
  historyIndex: number;
  duration: number;

  // Project actions
  createProject: (name: string, width: number, height: number, fps: number) => void;
  setCurrentProject: (project: Project | null) => void;

  // Media actions
  addMedia: (item: MediaItem) => void;
  removeMedia: (id: string) => void;
  setMedia: (media: MediaItem[]) => void;

  // Timeline actions
  addClip: (clip: TimelineClip) => void;
  updateClip: (id: string, updates: Partial<TimelineClip>) => void;
  removeClip: (id: string) => void;
  setTimeline: (clips: TimelineClip[]) => void;

  // Text overlay actions
  addTextOverlay: (overlay: TextOverlay) => void;
  updateTextOverlay: (id: string, updates: Partial<TextOverlay>) => void;
  removeTextOverlay: (id: string) => void;
  setTextOverlays: (overlays: TextOverlay[]) => void;

  // Playback actions
  setCurrentTime: (time: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setZoom: (zoom: number) => void;
  setSelectedClipId: (id: string | null) => void;

  // History actions
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
}

const saveToHistory = (timeline: TimelineClip[], textOverlays: TextOverlay[]) => ({
  timeline: JSON.parse(JSON.stringify(timeline)),
  textOverlays: JSON.parse(JSON.stringify(textOverlays)),
});

export const useStore = create<StoreState>((set) => ({
  currentProject: null,
  timeline: [],
  textOverlays: [],
  selectedClipId: null,
  currentTime: 0,
  isPlaying: false,
  zoom: 1,
  media: [],
  history: [],
  historyIndex: -1,
  duration: 0,

  createProject: (name, width, height, fps) => {
    const project: Project = {
      id: `project_${Date.now()}`,
      name,
      createdAt: Date.now(),
      modifiedAt: Date.now(),
      width,
      height,
      fps,
      duration: 0,
    };
    set({ currentProject: project, timeline: [], textOverlays: [], media: [] });
  },

  setCurrentProject: (project) => {
    set({
      currentProject: project,
      timeline: [],
      textOverlays: [],
      media: [],
      history: [],
      historyIndex: -1,
    });
  },

  addMedia: (item) => set((state) => ({ media: [...state.media, item] })),

  removeMedia: (id) =>
    set((state) => ({
      media: state.media.filter((m) => m.id !== id),
    })),

  setMedia: (media) => set({ media }),

  addClip: (clip) =>
    set((state) => {
      const newTimeline = [...state.timeline, clip];
      return { timeline: newTimeline };
    }),

  updateClip: (id, updates) =>
    set((state) => ({
      timeline: state.timeline.map((clip) =>
        clip.id === id ? { ...clip, ...updates } : clip
      ),
    })),

  removeClip: (id) =>
    set((state) => ({
      timeline: state.timeline.filter((clip) => clip.id !== id),
    })),

  setTimeline: (clips) => set({ timeline: clips }),

  addTextOverlay: (overlay) =>
    set((state) => ({ textOverlays: [...state.textOverlays, overlay] })),

  updateTextOverlay: (id, updates) =>
    set((state) => ({
      textOverlays: state.textOverlays.map((overlay) =>
        overlay.id === id ? { ...overlay, ...updates } : overlay
      ),
    })),

  removeTextOverlay: (id) =>
    set((state) => ({
      textOverlays: state.textOverlays.filter((overlay) => overlay.id !== id),
    })),

  setTextOverlays: (overlays) => set({ textOverlays: overlays }),

  setCurrentTime: (time) => set({ currentTime: time }),

  setIsPlaying: (playing) => set({ isPlaying: playing }),

  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(zoom, 10)) }),

  setSelectedClipId: (id) => set({ selectedClipId: id }),

  pushHistory: () =>
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(saveToHistory(state.timeline, state.textOverlays));
      return {
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    }),

  undo: () =>
    set((state) => {
      if (state.historyIndex > 0) {
        const newIndex = state.historyIndex - 1;
        const { timeline, textOverlays } = state.history[newIndex];
        return {
          timeline,
          textOverlays,
          historyIndex: newIndex,
          selectedClipId: null,
        };
      }
      return state;
    }),

  redo: () =>
    set((state) => {
      if (state.historyIndex < state.history.length - 1) {
        const newIndex = state.historyIndex + 1;
        const { timeline, textOverlays } = state.history[newIndex];
        return {
          timeline,
          textOverlays,
          historyIndex: newIndex,
          selectedClipId: null,
        };
      }
      return state;
    }),
}));
