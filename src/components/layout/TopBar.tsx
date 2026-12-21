import React, { useState } from 'react';
import { Menu, Undo2, Redo2, Settings, ChevronDown } from 'lucide-react';
import { useStore } from '../../store';

export const TopBar: React.FC = () => {
  const { currentProject, undo, redo } = useStore();
  const [showFileMenu, setShowFileMenu] = useState(false);
  const [showEditMenu, setShowEditMenu] = useState(false);

  return (
    <div className="bg-dark-panel border-b border-dark-border h-12 flex items-center justify-between px-4 gap-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-xs">F</span>
          </div>
          <span className="text-sm font-semibold text-white">Framely</span>
        </div>

        <div className="h-6 w-px bg-dark-border"></div>

        <span className="text-sm text-gray-400">
          {currentProject?.name || 'No Project'}
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex gap-2">
          <button
            onClick={undo}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 size={16} className="text-gray-400 hover:text-white" />
          </button>
          <button
            onClick={redo}
            className="p-1.5 hover:bg-dark-border rounded transition-colors"
            title="Redo (Ctrl+Shift+Z)"
          >
            <Redo2 size={16} className="text-gray-400 hover:text-white" />
          </button>
        </div>

        <div className="h-6 w-px bg-dark-border"></div>

        <div className="relative">
          <button
            onClick={() => setShowFileMenu(!showFileMenu)}
            className="px-2 py-1 text-xs text-gray-300 hover:bg-dark-border rounded flex items-center gap-1 transition-colors"
          >
            File <ChevronDown size={12} />
          </button>
          {showFileMenu && (
            <div className="absolute top-full left-0 mt-1 bg-dark-bg border border-dark-border rounded shadow-lg z-50 min-w-40">
              <button className="block w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-dark-border">
                New Project
              </button>
              <button className="block w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-dark-border border-t border-dark-border">
                Open Project
              </button>
              <button className="block w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-dark-border border-t border-dark-border">
                Save Project
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => setShowEditMenu(!showEditMenu)}
            className="px-2 py-1 text-xs text-gray-300 hover:bg-dark-border rounded flex items-center gap-1 transition-colors"
          >
            Edit <ChevronDown size={12} />
          </button>
          {showEditMenu && (
            <div className="absolute top-full left-0 mt-1 bg-dark-bg border border-dark-border rounded shadow-lg z-50 min-w-40">
              <button onClick={undo} className="block w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-dark-border">
                Undo
              </button>
              <button onClick={redo} className="block w-full text-left px-3 py-2 text-xs text-gray-300 hover:bg-dark-border border-t border-dark-border">
                Redo
              </button>
            </div>
          )}
        </div>

        <button
          className="p-1.5 hover:bg-dark-border rounded transition-colors"
          title="Settings"
        >
          <Settings size={16} className="text-gray-400 hover:text-white" />
        </button>
      </div>
    </div>
  );
};
