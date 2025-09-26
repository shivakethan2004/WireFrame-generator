import { create } from "zustand";

// Types
interface Block {
  id: string;
  type:
    | "button"
    | "input"
    | "text"
    | "image"
    | "container"
    | "header"
    | "nav"
    | "footer"
    | "card"
    | "form";
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string;
  style?: {
    backgroundColor?: string;
    borderColor?: string;
    textAlign?: "left" | "center" | "right";
    fontSize?: number;
  };
}

interface WireframeStore {
  blocks: Block[];
  selectedBlock: string | null;
  addBlock: (block: Omit<Block, "id">) => void;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  deleteBlock: (id: string) => void;
  selectBlock: (id: string | null) => void;
  generateFromQuery: (query: string) => void;
  exportToFigma: () => any;
  exportToJSON: () => string;
  importFromJSON: (data: string) => void;
  clearCanvas: () => void;
}

// AI Query Parser
const parseWireframeQuery = (query: string): Block[] => {
  const blocks: Block[] = [];
  let yOffset = 50;

  const lowerQuery = query.toLowerCase();

  // Header detection
  if (
    lowerQuery.includes("header") ||
    lowerQuery.includes("navigation") ||
    lowerQuery.includes("nav")
  ) {
    blocks.push({
      id: `header-${Date.now()}`,
      type: "header",
      x: 50,
      y: yOffset,
      width: 700,
      height: 80,
      content: "Header / Navigation",
      style: { backgroundColor: "#f3f4f6", textAlign: "center" },
    });
    yOffset += 100;
  }

  // Hero section
  if (
    lowerQuery.includes("hero") ||
    lowerQuery.includes("banner") ||
    lowerQuery.includes("main section")
  ) {
    blocks.push({
      id: `hero-${Date.now()}`,
      type: "container",
      x: 50,
      y: yOffset,
      width: 700,
      height: 200,
      content: "Hero Section",
      style: { backgroundColor: "#e5e7eb", textAlign: "center" },
    });
    yOffset += 220;
  }

  // Forms
  if (
    lowerQuery.includes("form") ||
    lowerQuery.includes("contact") ||
    lowerQuery.includes("signup") ||
    lowerQuery.includes("login")
  ) {
    blocks.push({
      id: `form-${Date.now()}`,
      type: "form",
      x: 50,
      y: yOffset,
      width: 400,
      height: 250,
      content: "Form",
      style: { backgroundColor: "#ffffff", borderColor: "#d1d5db" },
    });

    // Add form inputs
    blocks.push({
      id: `input1-${Date.now()}`,
      type: "input",
      x: 70,
      y: yOffset + 30,
      width: 360,
      height: 40,
      content: "Email Input",
    });

    blocks.push({
      id: `input2-${Date.now()}`,
      type: "input",
      x: 70,
      y: yOffset + 80,
      width: 360,
      height: 40,
      content: "Password Input",
    });

    blocks.push({
      id: `button-${Date.now()}`,
      type: "button",
      x: 70,
      y: yOffset + 130,
      width: 120,
      height: 40,
      content: "Submit",
      style: { backgroundColor: "#3b82f6" },
    });

    yOffset += 270;
  }

  // Cards/Grid
  if (
    lowerQuery.includes("cards") ||
    lowerQuery.includes("grid") ||
    lowerQuery.includes("products") ||
    lowerQuery.includes("gallery")
  ) {
    for (let i = 0; i < 3; i++) {
      blocks.push({
        id: `card-${i}-${Date.now()}`,
        type: "card",
        x: 50 + i * 240,
        y: yOffset,
        width: 220,
        height: 180,
        content: `Card ${i + 1}`,
        style: { backgroundColor: "#ffffff", borderColor: "#d1d5db" },
      });
    }
    yOffset += 200;
  }

  // Sidebar
  if (lowerQuery.includes("sidebar") || lowerQuery.includes("side panel")) {
    blocks.push({
      id: `sidebar-${Date.now()}`,
      type: "container",
      x: 50,
      y: yOffset,
      width: 200,
      height: 400,
      content: "Sidebar",
      style: { backgroundColor: "#f9fafb", borderColor: "#d1d5db" },
    });

    blocks.push({
      id: `main-content-${Date.now()}`,
      type: "container",
      x: 270,
      y: yOffset,
      width: 480,
      height: 400,
      content: "Main Content",
      style: { backgroundColor: "#ffffff", borderColor: "#d1d5db" },
    });

    yOffset += 420;
  }

  // Footer
  if (lowerQuery.includes("footer")) {
    blocks.push({
      id: `footer-${Date.now()}`,
      type: "footer",
      x: 50,
      y: yOffset,
      width: 700,
      height: 100,
      content: "Footer",
      style: { backgroundColor: "#374151", textAlign: "center" },
    });
  }

  // Buttons
  const buttonMatches = lowerQuery.match(/(\d+)\s*buttons?/);
  if (buttonMatches) {
    const count = parseInt(buttonMatches[1]);
    for (let i = 0; i < Math.min(count, 5); i++) {
      blocks.push({
        id: `btn-${i}-${Date.now()}`,
        type: "button",
        x: 50 + i * 130,
        y: yOffset,
        width: 120,
        height: 40,
        content: `Button ${i + 1}`,
        style: { backgroundColor: "#3b82f6" },
      });
    }
  }

  return blocks;
};
export const useWireframeStore = create<WireframeStore>((set, get) => ({
  blocks: [],
  selectedBlock: null,

  addBlock: (block) => {
    const newBlock = { ...block, id: `block-${Date.now()}-${Math.random()}` };
    set((state) => ({ blocks: [...state.blocks, newBlock] }));
  },

  updateBlock: (id, updates) => {
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === id ? { ...block, ...updates } : block
      ),
    }));
  },

  deleteBlock: (id) => {
    set((state) => ({
      blocks: state.blocks.filter((block) => block.id !== id),
      selectedBlock: state.selectedBlock === id ? null : state.selectedBlock,
    }));
  },

  selectBlock: (id) => {
    set({ selectedBlock: id });
  },

  generateFromQuery: (query) => {
    const newBlocks = parseWireframeQuery(query);
    set({ blocks: newBlocks, selectedBlock: null });
  },

  exportToFigma: () => {
    const { blocks } = get();
    return {
      name: "Wireframe",
      type: "FRAME",
      children: blocks.map((block) => ({
        name: block.content || block.type,
        type: "RECTANGLE",
        x: block.x,
        y: block.y,
        width: block.width,
        height: block.height,
        fills: [
          {
            type: "SOLID",
            color: {
              r: block.style?.backgroundColor
                ? parseInt(block.style.backgroundColor.slice(1, 3), 16) / 255
                : 1,
              g: block.style?.backgroundColor
                ? parseInt(block.style.backgroundColor.slice(3, 5), 16) / 255
                : 1,
              b: block.style?.backgroundColor
                ? parseInt(block.style.backgroundColor.slice(5, 7), 16) / 255
                : 1,
            },
          },
        ],
        strokes: [
          {
            type: "SOLID",
            color: { r: 0.8, g: 0.8, b: 0.8 },
          },
        ],
        strokeWeight: 1,
      })),
    };
  },

  exportToJSON: () => {
    const { blocks } = get();
    return JSON.stringify({ blocks, version: "1.0" }, null, 2);
  },

  importFromJSON: (data) => {
    try {
      const parsed = JSON.parse(data);
      if (parsed.blocks && Array.isArray(parsed.blocks)) {
        set({ blocks: parsed.blocks, selectedBlock: null });
      }
    } catch (error) {
      throw new Error("Invalid JSON format");
    }
  },

  clearCanvas: () => {
    set({ blocks: [], selectedBlock: null });
  },
}));
