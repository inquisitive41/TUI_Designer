import React, { useState } from 'react';
import { 
  FolderGit2, Settings, 
  MousePointer2, TextCursorInput, 
  ChevronDown, Box, Columns, Table as TableIcon,
  PieChart, GitMerge, List, ToggleLeft, Square, Layout, Frame,
  Layers, Type as TextIcon, Hash, CheckSquare, Search, Database, 
  Activity, Terminal, AppWindow, Blocks
} from 'lucide-react';
import { useProjectStore } from '../../core/state/projectStore';
import type { UUID } from '../../core/dom/types';

export const SidebarLeft: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Outline');
  const { project, selectedNodeId, selectNode } = useProjectStore();

  const WIDGET_CATEGORIES = [
    {
      name: 'Templates',
      items: [
        { type: 'Template:Login Form', icon: <Blocks size={16} /> },
        { type: 'Template:Settings Dialog', icon: <Blocks size={16} /> },
        { type: 'Template:Dashboard', icon: <Blocks size={16} /> },
        { type: 'Template:Installer', icon: <Blocks size={16} /> }
      ]
    },
    {
      name: 'Layout',
      items: [
        { type: 'Container', icon: <Layout size={16} /> },
        { type: 'Panel', icon: <Box size={16} /> },
        { type: 'Horizontal Layout', icon: <Columns size={16} /> },
        { type: 'Vertical Layout', icon: <Columns size={16} /> },
        { type: 'Grid Layout', icon: <Layout size={16} /> },
        { type: 'Flex Layout', icon: <Layout size={16} /> },
        { type: 'Spacer', icon: <Frame size={16} /> },
        { type: 'Separator', icon: <Frame size={16} /> }
      ]
    },
    {
      name: 'Containers',
      items: [
        { type: 'Window', icon: <AppWindow size={16} /> },
        { type: 'Card', icon: <Box size={16} /> },
        { type: 'Frame', icon: <Frame size={16} /> },
        { type: 'Canvas', icon: <Layers size={16} /> }
      ]
    },
    {
      name: 'Text',
      items: [
        { type: 'Label', icon: <TextIcon size={16} /> },
        { type: 'Title', icon: <TextIcon size={16} /> },
        { type: 'Paragraph', icon: <TextIcon size={16} /> },
        { type: 'Markdown', icon: <TextIcon size={16} /> },
        { type: 'Code Block', icon: <Hash size={16} /> }
      ]
    },
    {
      name: 'Input',
      items: [
        { type: 'Text Input', icon: <TextCursorInput size={16} /> },
        { type: 'Password', icon: <TextCursorInput size={16} /> },
        { type: 'Number Input', icon: <Hash size={16} /> },
        { type: 'Search', icon: <Search size={16} /> },
        { type: 'Text Area', icon: <TextCursorInput size={16} /> }
      ]
    },
    {
      name: 'Selection',
      items: [
        { type: 'Button', icon: <MousePointer2 size={16} /> },
        { type: 'Toggle Button', icon: <ToggleLeft size={16} /> },
        { type: 'Checkbox', icon: <CheckSquare size={16} /> },
        { type: 'Radio Button', icon: <Square size={16} /> },
        { type: 'Dropdown', icon: <List size={16} /> },
        { type: 'Tabs', icon: <Layers size={16} /> }
      ]
    },
    {
      name: 'Data',
      items: [
        { type: 'Table', icon: <TableIcon size={16} /> },
        { type: 'Tree View', icon: <GitMerge size={16} /> },
        { type: 'Property Grid', icon: <List size={16} /> },
        { type: 'JSON Viewer', icon: <Database size={16} /> }
      ]
    },
    {
      name: 'Visualization',
      items: [
        { type: 'Progress Bar', icon: <Activity size={16} /> },
        { type: 'Chart', icon: <PieChart size={16} /> },
        { type: 'Line Chart', icon: <Activity size={16} /> }
      ]
    },
    {
      name: 'Terminal',
      items: [
        { type: 'Terminal Output', icon: <Terminal size={16} /> },
        { type: 'Console', icon: <Terminal size={16} /> }
      ]
    },
    {
      name: 'Decorations',
      items: [
        { type: 'Border', icon: <Frame size={16} /> },
        { type: 'Line', icon: <Frame size={16} /> }
      ]
    }
  ];

  const onDragStart = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData('application/tui-widget-type', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const renderOutlineNode = (nodeId: UUID, depth = 0) => {
    if (!project) return null;
    const node = project.nodes[nodeId];
    if (!node) return null;

    const isSelected = selectedNodeId === node.uuid;

    return (
      <div key={node.uuid}>
        <div 
          style={{ 
            padding: `4px 8px 4px ${8 + depth * 12}px`, 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px',
            backgroundColor: isSelected ? 'var(--bg-active)' : 'transparent',
            color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)',
            cursor: 'pointer',
            userSelect: 'none'
          }}
          onClick={() => selectNode(node.uuid)}
        >
          {node.children && node.children.length > 0 ? <ChevronDown size={14} /> : <div style={{width: 14}} />}
          <span style={{ fontSize: '13px' }}>{node.name || node.type}</span>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)', marginLeft: 'auto' }}>{node.type}</span>
        </div>
        {node.children && node.children.map(childId => renderOutlineNode(childId, depth + 1))}
      </div>
    );
  };

  return (
    <div className="ide-sidebar ide-sidebar-left">
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', height: '100%' }}>
        <div style={{ width: '48px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '8px', gap: '16px' }}>
          <FolderGit2 size={24} color="var(--text-active)" />
          <Settings size={24} color="var(--text-secondary)" />
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div className="panel-header">
            <div className="tab-group" style={{ display: 'flex', gap: '8px' }}>
              <button className={`tab ${activeTab === 'Outline' ? 'active' : ''}`} onClick={() => setActiveTab('Outline')}>
                Outline
              </button>
              <button className={`tab ${activeTab === 'Components' ? 'active' : ''}`} onClick={() => setActiveTab('Components')}>
                Components
              </button>
            </div>
          </div>

          <div className="panel-content" style={{ padding: 0, overflowY: 'auto', flex: 1 }}>
            {activeTab === 'Outline' && (
              <div className="explorer-tree" style={{ padding: '8px 0' }}>
                {project && project.rootId ? renderOutlineNode(project.rootId) : (
                  <div style={{ padding: '8px 16px', color: 'var(--text-secondary)', fontSize: '13px' }}>No project loaded</div>
                )}
              </div>
            )}
            
            {activeTab === 'Components' && (
              WIDGET_CATEGORIES.map(category => (
                <div key={category.name}>
                  <div className="widget-category">{category.name}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', padding: '0 8px' }}>
                    {category.items.map(item => (
                      <div 
                        key={item.type}
                        className="widget-item" 
                        draggable 
                        onDragStart={(e) => onDragStart(e, item.type)}
                        style={{ padding: '4px 8px', gap: '6px', borderRadius: '4px', display: 'flex', alignItems: 'center' }}
                      >
                        <div style={{ color: 'var(--accent-primary)' }}>{item.icon}</div>
                        <span style={{ fontSize: '12px' }}>{item.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
