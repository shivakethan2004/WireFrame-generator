import { useState } from 'react'

import './App.css'

import { Download, Upload, Figma } from 'lucide-react';
import { Canvas } from './components/Canvas';
import { Toolbar } from './components/Toolbar';
import { QueryInput } from './components/QueryInput';
import { useWireframeStore } from './utils/useWireframeStore';

function App() {
  const { blocks, exportToFigma, exportToJSON, importFromJSON } = useWireframeStore();
  const [showQuery, setShowQuery] = useState(true);

  const handleExportJSON = () => {
    const data = exportToJSON();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wireframe.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = e.target?.result as string;
          importFromJSON(data);
        } catch (error) {
          alert('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleExportFigma = () => {
    const figmaData = exportToFigma();
    console.log('Figma export data:', figmaData);
    
    // Create a downloadable JSON file that can be imported via Figma plugin
    const blob = new Blob([JSON.stringify(figmaData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wireframe-figma.json';
    a.click();
    URL.revokeObjectURL(url);
    
    alert('Figma-compatible JSON downloaded! Import this file using a Figma plugin that supports JSON wireframe imports.');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">AI Wireframe Generator</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowQuery(!showQuery)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {showQuery ? 'Hide Query' : 'Show Query'}
            </button>
            <button
              onClick={handleExportJSON}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
            <label className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Import JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportJSON}
                className="hidden"
              />
            </label>
            <button
              onClick={handleExportFigma}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              <Figma className="w-4 h-4" />
              <span>Export to Figma</span>
            </button>
          </div>
        </div>
      </header>

      {/* Query Input */}
      {showQuery && (
        <div className="bg-white border-b px-6 py-4">
          <QueryInput />
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Toolbar */}
        <div className="w-64 bg-white border-r p-4">
          <Toolbar />
        </div>

        {/* Canvas */}
        <div className="flex-1 p-6">
          <Canvas />
        </div>
      </div>

      {/* Status Bar */}
      <div className="bg-gray-100 px-6 py-2 text-sm text-gray-600 border-t">
        {blocks.length} blocks on canvas | Click and drag to create elements | Use natural language queries to generate wireframes
      </div>
    </div>
  );
}

export default App
