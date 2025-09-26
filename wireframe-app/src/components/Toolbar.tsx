import { useWireframeStore } from "../utils/useWireframeStore";

export const Toolbar = () => {
  const { addBlock, clearCanvas, selectedBlock, updateBlock, blocks } = useWireframeStore();
  
  const selectedBlockData = blocks.find(b => b.id === selectedBlock);
  
  const blockTypes = [
    { type: 'button', label: 'Button', icon: '🔘' },
    { type: 'input', label: 'Input', icon: '📝' },
    { type: 'text', label: 'Text', icon: '📄' },
    { type: 'image', label: 'Image', icon: '🖼️' },
    { type: 'container', label: 'Container', icon: '📦' },
    { type: 'header', label: 'Header', icon: '🔝' },
    { type: 'nav', label: 'Navigation', icon: '🧭' },
    { type: 'footer', label: 'Footer', icon: '🔽' },
    { type: 'card', label: 'Card', icon: '🎴' },
    { type: 'form', label: 'Form', icon: '📋' },
  ];

  const handleAddBlock = (type: string) => {
    const x = Math.random() * 300 + 50;
    const y = Math.random() * 300 + 50;
    
    const dimensions = {
      button: { width: 120, height: 40 },
      input: { width: 200, height: 40 },
      text: { width: 150, height: 80 },
      image: { width: 200, height: 150 },
      container: { width: 300, height: 200 },
      header: { width: 700, height: 80 },
      nav: { width: 200, height: 300 },
      footer: { width: 700, height: 80 },
      card: { width: 250, height: 200 },
      form: { width: 350, height: 300 },
    };

    addBlock({
      type: type as any,
      x,
      y,
      ...dimensions[type as keyof typeof dimensions],
      content: `${type.charAt(0).toUpperCase() + type.slice(1)}`,
    });
  };

  const updateSelectedBlockStyle = (styleUpdate: any) => {
    if (selectedBlock) {
      updateBlock(selectedBlock, {
        style: { ...selectedBlockData?.style, ...styleUpdate }
      });
    }
  };

  const updateSelectedBlockContent = (content: string) => {
    if (selectedBlock) {
      updateBlock(selectedBlock, { content });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-3">Elements</h3>
        <div className="grid grid-cols-2 gap-2">
          {blockTypes.map((blockType) => (
            <button
              key={blockType.type}
              onClick={() => handleAddBlock(blockType.type)}
              className="flex items-center space-x-2 p-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <span>{blockType.icon}</span>
              <span className="truncate">{blockType.label}</span>
            </button>
          ))}
        </div>
      </div>

      {selectedBlockData && (
        <div className="border-t pt-4">
          <h3 className="text-lg font-semibold mb-3">Properties</h3>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Content</label>
              <input
                type="text"
                value={selectedBlockData.content || ''}
                onChange={(e) => updateSelectedBlockContent(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="Enter content..."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium mb-1">Width</label>
                <input
                  type="number"
                  value={selectedBlockData.width}
                  onChange={(e) => selectedBlock && updateBlock(selectedBlock, { width: parseInt(e.target.value) || 0 })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Height</label>
                <input
                  type="number"
                  value={selectedBlockData.height}
                  onChange={(e) => selectedBlock && updateBlock(selectedBlock, { height: parseInt(e.target.value) || 0 })}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Background Color</label>
              <input
                type="color"
                value={selectedBlockData.style?.backgroundColor || '#ffffff'}
                onChange={(e) => updateSelectedBlockStyle({ backgroundColor: e.target.value })}
                className="w-full h-8 border border-gray-300 rounded"
              />
            </div>
            
            {selectedBlockData.type === 'text' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-1">Text Align</label>
                  <select
                    value={selectedBlockData.style?.textAlign || 'left'}
                    onChange={(e) => updateSelectedBlockStyle({ textAlign: e.target.value })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  >
                    <option value="left">Left</option>
                    <option value="center">Center</option>
                    <option value="right">Right</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Font Size</label>
                  <input
                    type="number"
                    value={selectedBlockData.style?.fontSize || 14}
                    onChange={(e) => updateSelectedBlockStyle({ fontSize: parseInt(e.target.value) || 14 })}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                    min="8"
                    max="72"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div className="border-t pt-4">
        <button
          onClick={clearCanvas}
          className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Clear Canvas
        </button>
      </div>
    </div>
  );
};