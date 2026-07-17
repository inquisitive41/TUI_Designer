import { create } from 'zustand';
import type { BaseNode, TUIProject, UUID, NodeType, NodeStyle, TargetProfile } from '../dom/types';

interface ClipboardData {
  rootNode: BaseNode;
  descendants: Record<UUID, BaseNode>;
}

interface ProjectState {
  project: TUIProject | null;
  selectedNodeId: UUID | null;
  exportModalOpen: boolean;
  exportCode: string;
  exportLanguage: string;
  viewMode: 'Design' | 'Split' | 'Preview';
  
  clipboard: ClipboardData | null;
  showGrid: boolean;
  snapToGrid: boolean;

  // History State
  past: TUIProject[];
  future: TUIProject[];

  // Actions
  initProject: () => void;
  newProject: () => void;
  loadProject: (project: TUIProject) => void;
  selectNode: (id: UUID | null) => void;
  
  updateNodeProperty: (id: UUID, key: string, value: any) => void;
  updateNodeLayout: (id: UUID, layout: Partial<import('../dom/types').NodeLayout>) => void;
  updateNodeStyle: (id: UUID, style: Partial<NodeStyle>) => void;
  updateNodeType: (id: UUID, type: NodeType) => void;
  updateNodeName: (id: UUID, name: string) => void;
  
  addNode: (node: Omit<import('../dom/types').BaseNode, 'uuid' | 'version'>, parentId: UUID) => void;
  deleteNode: (id: UUID) => void;
  
  copyNode: (id: UUID) => void;
  cutNode: (id: UUID) => void;
  pasteNode: (parentId: UUID) => void;

  toggleGrid: () => void;
  toggleSnapToGrid: () => void;

  updateTerminalSize: (width: number, height: number) => void;
  updateTargetProfile: (profile: TargetProfile) => void;
  setViewMode: (mode: 'Design' | 'Split' | 'Preview') => void;

  addTemplateSubtree: (templateNodes: Record<UUID, BaseNode>, rootTemplateId: UUID, parentId: UUID, x: number, y: number) => void;

  undo: () => void;
  redo: () => void;
  
  openExportModal: (code: string, language: string) => void;
  closeExportModal: () => void;
}

export function generateUUID(): UUID {
  return crypto.randomUUID() as UUID;
}

function createDefaultProject(): TUIProject {
  const rootId = generateUUID();
  const rootNode: BaseNode = {
    uuid: rootId,
    name: 'Main Window',
    type: 'Window',
    parentId: null,
    children: [],
    properties: { title: 'TUI Studio' },
    events: {},
    layout: { x: 0, y: 0, width: 80, height: 24 },
    style: { bgColor: '#0a0b10', fgColor: '#a9b1d6', border: 'Single' },
    state: 'Normal',
    visible: true,
    version: 1,
  };

  return {
    uuid: generateUUID(),
    name: 'Untitled Project',
    rootId,
    nodes: {
      [rootId]: rootNode,
    },
    terminalWidth: 80,
    terminalHeight: 24,
    targetProfile: {
      id: 'modern',
      name: 'Modern Terminal',
      capabilities: { unicode: true, trueColor: true, mouse: true }
    }
  };
}

// Helper to gather all descendants
function gatherDescendants(nodes: Record<UUID, BaseNode>, rootId: UUID, targetMap: Record<UUID, BaseNode>) {
  const root = nodes[rootId];
  if (!root) return;
  targetMap[rootId] = { ...root, children: [...root.children] };
  for (const childId of root.children) {
    gatherDescendants(nodes, childId, targetMap);
  }
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  project: null,
  selectedNodeId: null,
  exportModalOpen: false,
  exportCode: '',
  exportLanguage: '',
  viewMode: 'Design',
  
  clipboard: null,
  showGrid: true,
  snapToGrid: true,

  past: [],
  future: [],

  initProject: () => set({ project: createDefaultProject(), past: [], future: [], selectedNodeId: null }),
  
  newProject: () => set({ project: createDefaultProject(), past: [], future: [], selectedNodeId: null, clipboard: null }),

  loadProject: (project) => set({ project, past: [], future: [], selectedNodeId: null }),

  selectNode: (id) => set({ selectedNodeId: id }),

  updateNodeProperty: (id, key, value) =>
    set((state) => {
      if (!state.project) return state;
      const node = state.project.nodes[id];
      if (!node) return state;

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            [id]: {
              ...node,
              properties: { ...node.properties, [key]: value },
              version: node.version + 1,
            },
          },
        },
      };
    }),

  updateNodeLayout: (id, layoutUpdate) =>
    set((state) => {
      if (!state.project) return state;
      const node = state.project.nodes[id];
      if (!node) return state;

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            [id]: {
              ...node,
              layout: { ...node.layout, ...layoutUpdate },
              version: node.version + 1,
            },
          },
        },
      };
    }),

  updateNodeStyle: (id, styleUpdate) =>
    set((state) => {
      if (!state.project) return state;
      const node = state.project.nodes[id];
      if (!node) return state;

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            [id]: {
              ...node,
              style: { ...node.style, ...styleUpdate },
              version: node.version + 1,
            },
          },
        },
      };
    }),

  updateNodeType: (id, type) =>
    set((state) => {
      if (!state.project) return state;
      const node = state.project.nodes[id];
      if (!node) return state;

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            [id]: {
              ...node,
              type,
              version: node.version + 1,
            },
          },
        },
      };
    }),

  updateNodeName: (id, name) =>
    set((state) => {
      if (!state.project) return state;
      const node = state.project.nodes[id];
      if (!node) return state;

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            [id]: { ...node, name, version: node.version + 1 },
          },
        },
      };
    }),

  addNode: (nodeData, parentId) =>
    set((state) => {
      if (!state.project) return state;
      const parent = state.project.nodes[parentId];
      if (!parent) return state;

      const newNode: BaseNode = {
        ...nodeData,
        uuid: generateUUID(),
        version: 1,
      };

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            [newNode.uuid]: newNode,
            [parentId]: {
              ...parent,
              children: [...parent.children, newNode.uuid],
              version: parent.version + 1,
            },
          },
        },
      };
    }),

  deleteNode: (id) => 
    set((state) => {
      if (!state.project || id === state.project.rootId) return state; // cannot delete root
      
      const node = state.project.nodes[id];
      if (!node || !node.parentId) return state;

      const parent = state.project.nodes[node.parentId];
      if (!parent) return state;

      // gather all descendants to delete
      const nodesToDelete: Record<UUID, BaseNode> = {};
      gatherDescendants(state.project.nodes, id, nodesToDelete);

      const newNodes = { ...state.project.nodes };
      for (const delId of Object.keys(nodesToDelete)) {
        delete newNodes[delId];
      }

      newNodes[parent.uuid] = {
        ...parent,
        children: parent.children.filter(c => c !== id),
        version: parent.version + 1
      };

      return {
        past: [...state.past, state.project],
        future: [],
        selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
        project: {
          ...state.project,
          nodes: newNodes
        }
      };
    }),

  copyNode: (id) =>
    set((state) => {
      if (!state.project || id === state.project.rootId) return state;
      const rootNode = state.project.nodes[id];
      if (!rootNode) return state;

      const descendants: Record<UUID, BaseNode> = {};
      gatherDescendants(state.project.nodes, id, descendants);

      return {
        clipboard: {
          rootNode: { ...rootNode },
          descendants
        }
      };
    }),

  cutNode: (id) => {
    const state = get();
    if (!state.project || id === state.project.rootId) return;
    state.copyNode(id);
    state.deleteNode(id);
  },

  pasteNode: (parentId) =>
    set((state) => {
      if (!state.project || !state.clipboard) return state;
      
      const parent = state.project.nodes[parentId];
      if (!parent) return state;

      const uuidMap = new Map<UUID, UUID>();
      const newNodes: Record<UUID, BaseNode> = {};

      // generate new UUIDs
      for (const oldId of Object.keys(state.clipboard.descendants)) {
        uuidMap.set(oldId, generateUUID());
      }

      const newRootId = uuidMap.get(state.clipboard.rootNode.uuid)!;

      // remap and clone
      for (const [oldId, oldNode] of Object.entries(state.clipboard.descendants)) {
        const newId = uuidMap.get(oldId)!;
        newNodes[newId] = {
          ...oldNode,
          uuid: newId,
          parentId: oldId === state.clipboard.rootNode.uuid ? parentId : uuidMap.get(oldNode.parentId as string)!,
          children: oldNode.children.map(c => uuidMap.get(c)!),
          version: 1,
        };
      }

      // Offset pasted root
      const pastedRoot = newNodes[newRootId];
      if (typeof pastedRoot.layout.x === 'number') pastedRoot.layout.x += 2;
      if (typeof pastedRoot.layout.y === 'number') pastedRoot.layout.y += 2;

      return {
        past: [...state.past, state.project],
        future: [],
        project: {
          ...state.project,
          nodes: {
            ...state.project.nodes,
            ...newNodes,
            [parentId]: {
              ...parent,
              children: [...parent.children, newRootId],
              version: parent.version + 1
            }
          }
        }
      };
    }),

  toggleGrid: () => set(state => ({ showGrid: !state.showGrid })),
  toggleSnapToGrid: () => set(state => ({ snapToGrid: !state.snapToGrid })),

  updateTerminalSize: (width, height) => set((state) => {
    if (!state.project) return state;
    const newProject = { ...state.project, terminalWidth: width, terminalHeight: height };
    return {
      project: newProject,
      past: [...state.past, state.project],
      future: []
    };
  }),

  updateTargetProfile: (profile) => set((state) => {
    if (!state.project) return state;
    const newProject = { ...state.project, targetProfile: profile };
    return {
      project: newProject,
      past: [...state.past, state.project],
      future: []
    };
  }),

  setViewMode: (mode) => set({ viewMode: mode }),

  addTemplateSubtree: (templateNodes, rootTemplateId, parentId, x, y) => {
    set((state) => {
      if (!state.project) return state;
      const parentNode = state.project.nodes[parentId];
      if (!parentNode) return state;

      // Ensure the root of the template is placed correctly
      const templateRoot = templateNodes[rootTemplateId];
      if (templateRoot) {
        templateRoot.layout.x = x;
        templateRoot.layout.y = y;
        templateRoot.parentId = parentId;
      }

      const newNodes = { ...state.project.nodes, ...templateNodes };
      const newParentChildren = [...parentNode.children, rootTemplateId];

      const newProject: TUIProject = {
        ...state.project,
        nodes: {
          ...newNodes,
          [parentId]: {
            ...parentNode,
            children: newParentChildren
          }
        }
      };

      return {
        project: newProject,
        past: [...state.past, state.project],
        future: []
      };
    });
  },

  undo: () => set((state) => {
    if (state.past.length === 0 || !state.project) return state;
    const previous = state.past[state.past.length - 1];
    const newPast = state.past.slice(0, state.past.length - 1);
    return {
      past: newPast,
      project: previous,
      future: [state.project, ...state.future],
      selectedNodeId: null
    };
  }),

  redo: () => set((state) => {
    if (state.future.length === 0 || !state.project) return state;
    const next = state.future[0];
    const newFuture = state.future.slice(1);
    return {
      past: [...state.past, state.project],
      project: next,
      future: newFuture,
      selectedNodeId: null
    };
  }),

  openExportModal: (code, language) => set({ exportModalOpen: true, exportCode: code, exportLanguage: language }),
  closeExportModal: () => set({ exportModalOpen: false, exportCode: '', exportLanguage: '' })
}));
