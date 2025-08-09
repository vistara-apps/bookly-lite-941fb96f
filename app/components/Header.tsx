
'use client';

import type { ReactNode } from 'react';

interface HeaderProps {
  saveFrameButton: ReactNode;
  currentView: 'calendar' | 'form' | 'list';
  onViewChange: (view: 'calendar' | 'form' | 'list') => void;
  onOpenUrl: (url: string) => void;
}

export function Header({ saveFrameButton, currentView, onViewChange, onOpenUrl }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 max-w-4xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">📅</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Bookly Lite</h1>
          </div>
          
          <nav className="flex items-center space-x-4">
            <button
              onClick={() => onViewChange('calendar')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                currentView === 'calendar' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Calendar
            </button>
            <button
              onClick={() => onViewChange('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                currentView === 'list' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Appointments
            </button>
            {saveFrameButton}
          </nav>
        </div>
      </div>
    </header>
  );
}
