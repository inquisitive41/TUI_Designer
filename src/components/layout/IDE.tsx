import React, { useEffect } from 'react';
import { MenuBar } from './MenuBar';
import { ToolBar } from './ToolBar';
import { SidebarLeft } from './SidebarLeft';
import { SidebarRight } from './SidebarRight';
import { StatusBar } from './StatusBar';
import { BottomPanel } from './BottomPanel';
import { Canvas } from '../canvas/Canvas';
import { ExportModal } from './ExportModal';
import '../../styles/design-system.css';
import { useProjectStore } from '../../core/state/projectStore';

export const IDE: React.FC = () => {
  const { 
    project, selectedNodeId, clipboard,
    undo, redo, deleteNode, copyNode, cutNode, pasteNode
  } = useProjectStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z') {
          if (e.shiftKey) redo();
          else undo();
          e.preventDefault();
        } else if (e.key === 'y') {
          redo();
          e.preventDefault();
        } else if (e.key === 'c' && selectedNodeId) {
          copyNode(selectedNodeId);
          e.preventDefault();
        } else if (e.key === 'x' && selectedNodeId) {
          cutNode(selectedNodeId);
          e.preventDefault();
        } else if (e.key === 'v') {
          if (clipboard && project) {
             let targetId = project.rootId;
             if (selectedNodeId) {
               const selected = project.nodes[selectedNodeId];
               if (selected.type === 'Window' || selected.type === 'Panel') {
                 targetId = selected.uuid;
               } else if (selected.parentId) {
                 targetId = selected.parentId;
               }
             }
             pasteNode(targetId);
             e.preventDefault();
          }
        }
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId) {
          deleteNode(selectedNodeId);
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeId, project, clipboard, undo, redo, deleteNode, copyNode, cutNode, pasteNode]);

  return (
    <div className="ide-container">
      <MenuBar />
      <ToolBar />
      <div className="ide-main">
        <SidebarLeft />
        <div className="ide-main-center">
          <Canvas />
          <BottomPanel />
        </div>
        <SidebarRight />
      </div>
      <StatusBar />
      <ExportModal />
    </div>
  );
};
