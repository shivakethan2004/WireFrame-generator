import React, { useState } from 'react';
import { useWireframeStore } from '../utils/useWireframeStore';
// Canvas Component
export const Canvas = () => {
  const { blocks, selectedBlock, selectBlock, updateBlock, deleteBlock } = useWireframeStore();
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const canvasRef = React.useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent, blockId: string) => {
    e.stopPropagation();
    selectBlock(blockId);
    
    const rect = e.currentTarget.getBoundingClientRect();
    const isResizeHandle = e.target !== e.currentTarget && 
      (e.target as HTMLElement).classList.contains('resize-handle');
    
    if (isResizeHandle) {
      setIsResizing(true);
    } else {
      setIsDragging(true);
    }
    
    setDragStart({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!selectedBlock || (!isDragging && !isResizing)) return;

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    const block = blocks.find(b => b.id === selectedBlock);
    if (!block) return;

    if (isDragging) {
      const newX = Math.max(0, e.clientX - canvasRect.left - dragStart.x);
      const newY = Math.max(0, e.clientY - canvasRect.top - dragStart.y);
      updateBlock(selectedBlock, { x: newX, y: newY });
    } else if (isResizing) {
      const newWidth = Math.max(50, e.clientX - canvasRect.left - block.x);
      const newHeight = Math.max(30, e.clientY - canvasRect.top - block.y);
      updateBlock(selectedBlock, { width: newWidth, height: newHeight });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      selectBlock(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Delete' && selectedBlock) {
      deleteBlock(selectedBlock);
    }
  };

  const getBlockStyle = (block: any) => {
    const baseStyle = {
      left: `${block.x}px`,
      top: `${block.y}px`,
      width: `${block.width}px`,
      height: `${block.height}px`,
    };

    switch (block.type) {
      case 'button':
        return {
          ...baseStyle,
          backgroundColor: block.style?.backgroundColor || '#3b82f6',
          color: 'white',
          border: '1px solid #2563eb',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
        };
      case 'input':
        return {
          ...baseStyle,
          backgroundColor: 'white',
          border: '2px solid #d1d5db',
          borderRadius: '6px',
          padding: '8px 12px',
          fontSize: '14px',
        };
      case 'text':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          border: '1px dashed #9ca3af',
          padding: '8px',
          fontSize: block.style?.fontSize || '14px',
          textAlign: block.style?.textAlign || 'left',
        };
      case 'header':
        return {
          ...baseStyle,
          backgroundColor: block.style?.backgroundColor || '#f3f4f6',
          border: '1px solid #d1d5db',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px',
          fontWeight: '600',
        };
      case 'footer':
        return {
          ...baseStyle,
          backgroundColor: block.style?.backgroundColor || '#374151',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
        };
      case 'card':
        return {
          ...baseStyle,
          backgroundColor: 'white',
          border: '1px solid #d1d5db',
          borderRadius: '8px',
          padding: '16px',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        };
      case 'form':
        return {
          ...baseStyle,
          backgroundColor: 'white',
          border: '2px solid #d1d5db',
          borderRadius: '8px',
          padding: '20px',
        };
      default:
        return {
          ...baseStyle,
          backgroundColor: block.style?.backgroundColor || '#f9fafb',
          border: '1px solid #d1d5db',
          borderRadius: '4px',
          padding: '12px',
        };
    }
  };

  return (
    <div 
      ref={canvasRef}
      className="relative w-full h-[800px] bg-white border-2 border-gray-200 rounded-lg overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleCanvasClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {blocks.map((block) => (
        <div
          key={block.id}
          className={`absolute select-none ${selectedBlock === block.id ? 'ring-2 ring-blue-500' : ''}`}
          style={getBlockStyle(block)}
          onMouseDown={(e) => handleMouseDown(e, block.id)}
        >
          <div className="pointer-events-none">
            {block.content || block.type}
          </div>
          
          {selectedBlock === block.id && (
            <div 
              className="resize-handle absolute -bottom-2 -right-2 w-4 h-4 bg-blue-500 cursor-se-resize"
              style={{ pointerEvents: 'auto' }}
            />
          )}
        </div>
      ))}
      
      {blocks.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <p className="text-lg mb-2">Empty Canvas</p>
            <p className="text-sm">Use the query input above or toolbar on the left to add elements</p>
          </div>
        </div>
      )}
    </div>
  );
};
