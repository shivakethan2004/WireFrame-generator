import { useState } from "react";
import { useWireframeStore } from "../utils/useWireframeStore";

export const QueryInput = () => {
  const [query, setQuery] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { generateFromQuery } = useWireframeStore();

  const exampleQueries = [
    "Create a login form with email and password fields",
    "Design a landing page with header, hero section, and footer",
    "Build a dashboard with sidebar navigation and main content area",
    "Make a card grid layout with 3 cards",
    "Create a contact form with name, email, and message fields",
    "Design an e-commerce product page with image and details",
  ];

  const handleGenerate = async () => {
    if (!query.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    generateFromQuery(query);
    setIsGenerating(false);
    setQuery('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  const useExampleQuery = (example: string) => {
    setQuery(example);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold mb-2">AI Wireframe Generator</h2>
        <p className="text-sm text-gray-600 mb-4">
          Describe your wireframe in natural language and watch it come to life!
        </p>
        
        <div className="flex space-x-2">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Describe your wireframe... (e.g., 'Create a login form with email and password fields')"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={2}
            disabled={isGenerating}
          />
          <button
            onClick={handleGenerate}
            disabled={!query.trim() || isGenerating}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              !query.trim() || isGenerating
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isGenerating ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                <span>Generating...</span>
              </div>
            ) : (
              'Generate'
            )}
          </button>
        </div>
      </div>
      
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Example prompts:</p>
        <div className="flex flex-wrap gap-2">
          {exampleQueries.map((example, index) => (
            <button
              key={index}
              onClick={() => useExampleQuery(example)}
              className="text-xs px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors"
              disabled={isGenerating}
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};