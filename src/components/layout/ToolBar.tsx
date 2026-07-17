import React, { useRef, useState } from 'react';
import { Undo, Redo, Play, LayoutGrid, Save, FolderOpen, FilePlus, Scissors, Copy, ClipboardPaste, Trash2, BoxSelect, Download } from 'lucide-react';
import { useProjectStore } from '../../core/state/projectStore';
import { ExportWizardModal } from '../export/ExportWizardModal';

export const ToolBar: React.FC = () => {
  const { 
    project, selectedNodeId, clipboard, past, future, viewMode, setViewMode,
    undo, redo, newProject, loadProject,
    copyNode, cutNode, pasteNode, deleteNode,
    showGrid, snapToGrid, toggleGrid, toggleSnapToGrid
  } = useProjectStore();
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isExportWizardOpen, setExportWizardOpen] = useState(false);

  const handleSave = () => {
    if (!project) return;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(project, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${project.name.replace(/\s+/g, '_')}.tui`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleLoadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const loadedProject = JSON.parse(event.target?.result as string);
        if (loadedProject && loadedProject.rootId) {
          loadProject(loadedProject);
        } else {
          alert('Invalid .tui file format');
        }
      } catch (err) {
        alert('Failed to parse .tui file');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // reset
  };

  const handlePaste = () => {
    if (!project) return;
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
  };

  const isRootSelected = selectedNodeId === project?.rootId;

  return (
    <div className="ide-toolbar">
      <input 
        type="file" 
        accept=".tui" 
        style={{ display: 'none' }} 
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      
      {/* Project Group */}
      <div className="toolbar-btn-group">
        <button className="icon-button" onClick={newProject}>
          <FilePlus size={18} /><span>New Project</span>
        </button>
        <button className="icon-button" onClick={handleLoadClick}>
          <FolderOpen size={18} /><span>Open</span>
        </button>
        <button className="icon-button" onClick={handleSave}>
          <Save size={18} /><span>Save</span>
        </button>
      </div>

      <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border-color)', margin: '0 8px' }} />
      
      {/* Edit Group */}
      <div className="toolbar-btn-group">
        <button className="icon-button" onClick={undo} disabled={past.length === 0}>
          <Undo size={18} /><span>Undo</span>
        </button>
        <button className="icon-button" onClick={redo} disabled={future.length === 0}>
          <Redo size={18} /><span>Redo</span>
        </button>
        <button className="icon-button" onClick={() => selectedNodeId && cutNode(selectedNodeId)} disabled={!selectedNodeId || isRootSelected}>
          <Scissors size={18} /><span>Cut</span>
        </button>
        <button className="icon-button" onClick={() => selectedNodeId && copyNode(selectedNodeId)} disabled={!selectedNodeId || isRootSelected}>
          <Copy size={18} /><span>Copy</span>
        </button>
        <button className="icon-button" onClick={handlePaste} disabled={!clipboard}>
          <ClipboardPaste size={18} /><span>Paste</span>
        </button>
        <button className="icon-button" onClick={() => selectedNodeId && deleteNode(selectedNodeId)} disabled={!selectedNodeId || isRootSelected}>
          <Trash2 size={18} /><span>Delete</span>
        </button>
      </div>

      <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border-color)', margin: '0 8px' }} />

      {/* Canvas Group */}
      <div className="toolbar-btn-group">
        <button className="icon-button" onClick={toggleGrid} style={{ color: showGrid ? 'var(--accent-hover)' : 'var(--text-primary)' }}>
          <LayoutGrid size={18} /><span>Toggle Grid</span>
        </button>
        <button className="icon-button" onClick={toggleSnapToGrid} style={{ color: snapToGrid ? 'var(--accent-hover)' : 'var(--text-primary)' }}>
          <BoxSelect size={18} /><span>Snap to Grid</span>
        </button>
      </div>

      <div style={{ width: '1px', height: '30px', backgroundColor: 'var(--border-color)', margin: '0 8px' }} />

      {/* View Mode Group */}
      <div className="toolbar-btn-group" style={{ backgroundColor: 'var(--bg-tertiary)', borderRadius: '4px', padding: '2px', gap: 0 }}>
        <button 
          className="icon-button" 
          onClick={() => setViewMode('Design')}
          style={{ padding: '4px 12px', borderRadius: '4px', backgroundColor: viewMode === 'Design' ? 'var(--accent-primary)' : 'transparent' }}
        >
          <span>Design</span>
        </button>
        <button 
          className="icon-button" 
          onClick={() => setViewMode('Split')}
          style={{ padding: '4px 12px', borderRadius: '4px', backgroundColor: viewMode === 'Split' ? 'var(--accent-primary)' : 'transparent' }}
        >
          <span>Split</span>
        </button>
        <button 
          className="icon-button" 
          onClick={() => setViewMode('Preview')}
          style={{ padding: '4px 12px', borderRadius: '4px', backgroundColor: viewMode === 'Preview' ? 'var(--accent-primary)' : 'transparent' }}
        >
          <span>Preview</span>
        </button>
      </div>

      <div style={{ flex: 1 }} />

      {/* Action Group */}
      <div className="toolbar-btn-group">
        <button className="icon-button" style={{ color: 'var(--accent-hover)' }}>
          <Play size={18} /><span>Run Preview</span>
        </button>
        
        <button 
          className="icon-button" 
          onClick={() => setExportWizardOpen(true)}
          style={{ backgroundColor: 'var(--bg-tertiary)', padding: '4px 12px', borderRadius: '4px' }}
        >
          <Download size={16} /><span>Export Project...</span>
        </button>
      </div>

      {isExportWizardOpen && (
        <ExportWizardModal onClose={() => setExportWizardOpen(false)} />
      )}
    </div>
  );
};
