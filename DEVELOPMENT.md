# Framely Development Guide

## Phase 1: Complete ✅

The initial layout and UI have been built with:
- Professional dark interface matching Adobe Premiere Pro
- Responsive layout with all major panels
- Proper TypeScript typing
- Zustand state management
- IndexedDB integration setup

## Phase 2: Media Importing (Next)

Tasks:
1. Implement drag-and-drop for media into media browser
2. Add thumbnail generation for videos and images
3. Implement actual media loading and caching
4. Store media in IndexedDB with blob management
5. Add duration detection for audio/video
6. Implement media preview on hover

Files to modify:
- `src/services/media.ts` - Already has stubs
- `src/components/media-browser/MediaBrowser.tsx`
- `src/hooks/useMediaUpload.ts` (create new)

## Phase 3: Timeline Interactions

Tasks:
1. Implement drag-and-drop clips onto timeline
2. Implement clip resizing (left/right edges)
3. Implement clip deletion
4. Implement clip trimming with split
5. Implement snap to timeline
6. Add visual feedback for dragging

Files to modify:
- `src/components/timeline/TimelineClipBlock.tsx`
- `src/components/timeline/TimelineTrack.tsx`
- Create `src/hooks/useClipDragDrop.ts`

## Phase 4: Preview & Playback

Tasks:
1. Implement actual canvas rendering of timeline composition
2. Add video playback synchronization
3. Implement audio mixing (Web Audio API)
4. Render multiple video layers
5. Handle image rendering with proper scaling/positioning
6. Synchronize playhead with actual media playback

Files to modify:
- `src/components/preview/Preview.tsx`
- Create `src/services/rendering.ts`
- Create `src/services/audioMixer.ts`

## Phase 5: Clip Properties & Effects

Tasks:
1. Implement full clip property editing
2. Add text overlay creation and editing
3. Implement basic transitions (fade, dissolve)
4. Add audio waveform visualization
5. Implement real-time property updates

Files to modify:
- `src/components/properties/PropertiesPanel.tsx`
- `src/components/timeline/TimelineTrack.tsx`
- Create `src/components/dialogs/TextOverlayDialog.tsx`
- Create `src/services/effects.ts`

## Phase 6: Undo/Redo & Persistence

Tasks:
1. Full undo/redo history implementation
2. Auto-save to IndexedDB
3. Project import/export
4. Session recovery
5. Keyboard shortcuts (Ctrl+Z, Ctrl+Shift+Z, Ctrl+S)

Files to modify:
- `src/store.ts` - Already has history stubs
- `src/services/storage.ts` - Extend with project save
- Create `src/hooks/useAutoSave.ts`
- Create `src/services/projectExport.ts`

## Phase 7: Video Export

Tasks:
1. Lazy-load FFmpeg.wasm
2. Render timeline to canvas
3. Mix audio tracks
4. Encode to MP4/WebM
5. Add export progress UI
6. Handle memory efficiently

Files to create:
- `src/services/ffmpegExport.ts`
- `src/components/dialogs/ExportDialog.tsx`
- `src/hooks/useFFmpeg.ts`

## Phase 8: Testing & Optimization

Tasks:
1. Performance profiling
2. Memory leak detection
3. Browser compatibility testing
4. Edge case testing
5. UI/UX polish

## State Management (Zustand Store)

Current state structure:
```typescript
{
  // Project
  currentProject: Project | null
  
  // Timeline
  timeline: TimelineClip[]
  textOverlays: TextOverlay[]
  
  // UI
  selectedClipId: string | null
  currentTime: number
  isPlaying: boolean
  zoom: number
  
  // Media
  media: MediaItem[]
  
  // History
  history: Array<{ timeline, textOverlays }>
  historyIndex: number
}
```

## Performance Considerations

1. **Avoid unnecessary renders**: Use `useCallback` and `useSelector` patterns
2. **Virtualize long lists**: For media browser with thousands of items
3. **Lazy-load heavy libraries**: FFmpeg only when exporting
4. **Use Web Workers**: For thumbnail generation and export
5. **Object URL management**: Clean up all blob URLs after use
6. **Canvas caching**: Cache rendered clips for performance

## Key APIs Used

- **IndexedDB**: Large media storage and project persistence
- **Canvas 2D**: Video composition rendering
- **Web Audio API**: Audio mixing and effects
- **HTML5 Video**: Media decoding and frame access
- **FFmpeg.wasm**: Video codec support and export
- **Drag and Drop API**: Media and clip handling
- **Local Storage**: UI preferences and settings

## Deployment

Deploy to Vercel:
```bash
vercel --prod
```

Environment will auto-detect Vite and build with:
- Output to `dist/`
- Static hosting
- Zero server requirements

## Testing Commands

```bash
# Development with hot reload
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Type checking
npx tsc --noEmit

# Linting (when configured)
npm run lint
```

## Browser Support Target

- Chrome/Edge 90+ (Chromium-based)
- Firefox 88+
- Safari 14+

All use modern APIs:
- IndexedDB
- Canvas 2D
- Web Audio API
- Fetch API
- File API

## Known Limitations & Trade-offs

1. **No real-time preview** until Phase 4 - Preview is placeholder
2. **No audio waveform** until Phase 5 - Shows as solid block
3. **No drag-drop** until Phase 3 - Must use properties panel
4. **No export** until Phase 7 - Export button disabled
5. **Single undo stack** - Not per-track or branching
6. **No GPU acceleration** yet - All CPU-based rendering
7. **No plugin system** - Core features only
8. **No collaboration** - Single-user only

## Future Enhancements

- GPU-accelerated rendering with WebGL
- Real-time effects (blur, color grading)
- Video codec selection
- Variable frame rates per clip
- Keyframe animation
- Bezier curves for property animation
- Multicam editing
- Timeline markers and notes
- Project templates
- Cloud backup (optional backend)
