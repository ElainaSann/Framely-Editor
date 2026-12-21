# Framely - Web-Based Video Editor

A professional, browser-based video editor inspired by Adobe Premiere Pro. Built entirely in the browser with no backend requirements.

## Features (Phase 1 - Layout & UI)

✅ Professional dark interface matching desktop editing software
✅ Responsive layout with media browser, preview monitor, properties panel, and timeline
✅ Top navigation bar with menus and undo/redo controls
✅ Media library with import buttons for video, audio, and images
✅ Large preview monitor with playback controls
✅ Timeline with multiple video and audio tracks
✅ Track controls (visibility, mute, lock)
✅ Properties panel for clip selection
✅ Zoom controls for timeline
✅ Project creation dialog

## Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **Storage**: IndexedDB (for media and projects)
- **APIs**: HTML5 Video, Canvas, Web Audio

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

This will start the development server at `http://localhost:5173`

## Production Build

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Vite and build accordingly
4. Click Deploy

Alternatively, use Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── TopBar.tsx
│   ├── media-browser/
│   │   ├── MediaBrowser.tsx
│   │   └── MediaThumbnail.tsx
│   ├── preview/
│   │   └── Preview.tsx
│   ├── properties/
│   │   └── PropertiesPanel.tsx
│   └── timeline/
│       ├── Timeline.tsx
│       ├── TimelineRuler.tsx
│       ├── TimelineTrack.tsx
│       └── TimelineClipBlock.tsx
├── services/
│   ├── media.ts (media processing)
│   └── storage.ts (IndexedDB operations)
├── store.ts (Zustand state management)
├── types/
│   └── index.ts (TypeScript definitions)
├── App.tsx
├── main.tsx
└── index.css
```

## Keyboard Shortcuts (Coming in Phase 5)

- `Space`: Play/Pause
- `Delete`: Delete selected clip
- `Ctrl + Z`: Undo
- `Ctrl + Shift + Z`: Redo
- `Ctrl + S`: Save project
- `Ctrl + A`: Select all clips
- `C`: Cut tool
- `V`: Selection tool
- `+/-`: Timeline zoom

## Known Limitations (Phase 1)

- Preview monitor shows placeholder (actual rendering in Phase 4)
- Clip dragging/resizing in timeline not yet fully functional (Phase 3)
- No video export functionality (Phase 7)
- No text overlays (Phase 5)
- No transitions (Phase 5)
- No actual audio waveform visualization yet (Phase 5)
- Project save/load not yet implemented (Phase 6)
- Undo/redo not fully integrated (Phase 6)

## Planned Phases

**Phase 2**: Media importing, thumbnail generation, IndexedDB storage
**Phase 3**: Timeline interactions (drag, drop, trim, split, delete)
**Phase 4**: Synchronized video preview and playback
**Phase 5**: Clip properties, text overlays, audio controls, transitions
**Phase 6**: Undo/redo and auto-save
**Phase 7**: Video export with FFmpeg.wasm
**Phase 8**: Testing, optimization, and bug fixes

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT
