import React, { useEffect, useState } from 'react';
import { useStore } from './store';
import { initDatabase } from './services/storage';
import { TopBar } from './components/layout/TopBar';
import { MediaBrowser } from './components/media-browser/MediaBrowser';
import { Preview } from './components/preview/Preview';
import { PropertiesPanel } from './components/properties/PropertiesPanel';
import { Timeline } from './components/timeline/Timeline';

function App() {
  const { createProject } = useStore();
  const [dbReady, setDbReady] = useState(false);
  const [showProjectDialog, setShowProjectDialog] = useState(true);

  useEffect(() => {
    const initDB = async () => {
      try {
        await initDatabase();
        setDbReady(true);
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };

    initDB();
  }, []);

  const handleCreateProject = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('projectName') as string;

    createProject(name, 1920, 1080, 30);
    setShowProjectDialog(false);
  };

  if (!dbReady) {
    return (
      <div className="w-full h-screen bg-dark-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl font-semibold text-white mb-2">Framely</div>
          <div className="text-gray-400">Initializing...</div>
        </div>
      </div>
    );
  }

  if (showProjectDialog) {
    return (
      <div className="w-full h-screen bg-dark-bg flex items-center justify-center">
        <div className="bg-dark-panel border border-dark-border rounded-lg p-8 max-w-md w-full">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold">F</span>
              </div>
              <span className="text-lg font-semibold text-white">Framely</span>
            </div>
            <p className="text-xs text-gray-400">
              Professional web-based video editor
            </p>
          </div>

          <form onSubmit={handleCreateProject}>
            <div className="mb-4">
              <label className="text-xs text-gray-300 block mb-2">
                Project Name
              </label>
              <input
                type="text"
                name="projectName"
                placeholder="My Video Project"
                defaultValue="My Project"
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
              <div>
                <label className="text-gray-300 block mb-1">Width</label>
                <input
                  type="number"
                  name="width"
                  defaultValue="1920"
                  className="w-full px-2 py-1 bg-dark-bg border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
                />
              </div>
              <div>
                <label className="text-gray-300 block mb-1">Height</label>
                <input
                  type="number"
                  name="height"
                  defaultValue="1080"
                  className="w-full px-2 py-1 bg-dark-bg border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="text-xs text-gray-300 block mb-1">FPS</label>
              <select
                name="fps"
                defaultValue="30"
                className="w-full px-2 py-1 bg-dark-bg border border-dark-border rounded outline-none focus:border-blue-500 text-gray-300 text-sm"
              >
                <option value="24">24 FPS</option>
                <option value="30">30 FPS</option>
                <option value="60">60 FPS</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded transition-colors"
            >
              Create Project
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen bg-dark-bg flex flex-col">
      <TopBar />

      <div className="flex-1 overflow-hidden flex gap-0">
        {/* Media Browser */}
        <div className="w-56 overflow-hidden">
          <MediaBrowser />
        </div>

        {/* Center panels */}
        <div className="flex-1 overflow-hidden flex flex-col gap-0">
          {/* Preview */}
          <div className="h-1/2 overflow-hidden">
            <Preview />
          </div>

          {/* Timeline */}
          <div className="h-1/2 overflow-hidden">
            <Timeline />
          </div>
        </div>

        {/* Properties Panel */}
        <div className="w-56 overflow-hidden">
          <PropertiesPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
