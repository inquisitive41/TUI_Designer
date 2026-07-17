import React, { useState } from 'react';
import { useProjectStore } from '../../core/state/projectStore';
import { X } from 'lucide-react';

export const SidebarRight: React.FC = () => {
  const { project, selectedNodeId, updateNodeLayout, updateNodeName, updateNodeStyle, updateNodeType, selectNode } = useProjectStore();
  const [activeTab, setActiveTab] = useState('Properties');

  if (!project || !selectedNodeId) {
    return (
      <div className="ide-sidebar ide-sidebar-right">
        <div className="panel-header">Properties Inspector</div>
        <div style={{ padding: '20px', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Select an element to view properties
        </div>
      </div>
    );
  }

  const selectedNode = project.nodes[selectedNodeId];
  if (!selectedNode) return null;

  const handleLayoutChange = (key: string, value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue)) {
      updateNodeLayout(selectedNodeId, { [key]: numValue });
    }
  };

  const tabs = ['Properties', 'Events', 'Bindings'];

  return (
    <div className="ide-sidebar ide-sidebar-right">
      <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Properties Inspector</span>
        <button className="icon-button" onClick={() => selectNode(null)}><X size={14} /></button>
      </div>

      {/* Header ID/Type */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ fontSize: '14px', fontWeight: 'bold', color: 'var(--text-active)', marginBottom: '4px' }}>
          {selectedNode.name}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
          {selectedNode.type} &bull; {selectedNode.uuid.split('-')[0]}
        </div>
      </div>

      <div className="tabs-header">
        {tabs.map(t => (
          <button 
            key={t}
            className={`tab-btn ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
            style={{ flex: 1, textAlign: 'center', padding: '6px 0' }}
          >
            {t}
          </button>
        ))}
      </div>

      {activeTab === 'Properties' && (
        <div className="panel-content" style={{ overflowY: 'auto' }}>
          {/* General */}
          <div className="prop-section">
            <div className="prop-section-title">General</div>
            <div className="prop-row">
              <span className="prop-label">ID</span>
              <input 
                type="text" 
                className="prop-input" 
                value={selectedNode.name} 
                onChange={(e) => updateNodeName(selectedNodeId, e.target.value)}
              />
            </div>
            <div className="prop-row">
              <span className="prop-label">Type</span>
              <select 
                className="prop-input" 
                value={selectedNode.type}
                onChange={(e) => updateNodeType(selectedNodeId, e.target.value as any)}
              >
                <option value="Window">Window</option>
                <option value="Panel">Panel</option>
                <option value="Label">Label</option>
                <option value="Button">Button</option>
                <option value="Input">Input</option>
                <option value="List">List</option>
                <option value="Table">Table</option>
                <option value="Chart">Chart</option>
              </select>
            </div>
          </div>

          {/* Layout Settings */}
          <div className="prop-section">
            <div className="prop-section-title">Layout</div>
            
            <div className="prop-row">
              <span className="prop-label">Manager</span>
              <select 
                className="prop-input" 
                value={selectedNode.layout.layoutManager || 'Absolute'}
                onChange={(e) => updateNodeLayout(selectedNodeId, { layoutManager: e.target.value as any })}
              >
                <option value="Absolute">Absolute</option>
                <option value="Horizontal">Horizontal</option>
                <option value="Vertical">Vertical</option>
                <option value="Grid">Grid</option>
                <option value="Flex">Flex</option>
                <option value="Dock">Dock</option>
                <option value="Stack">Stack</option>
              </select>
            </div>

            <div className="prop-row">
              <span className="prop-label">Constraint</span>
              <select 
                className="prop-input" 
                value={selectedNode.layout.constraint || 'Top'}
                onChange={(e) => updateNodeLayout(selectedNodeId, { constraint: e.target.value as any })}
              >
                <option value="Top">Top</option>
                <option value="Bottom">Bottom</option>
                <option value="Left">Left</option>
                <option value="Right">Right</option>
                <option value="Center">Center</option>
                <option value="Stretch">Stretch</option>
              </select>
            </div>

            <div className="prop-row">
              <span className="prop-label">X</span>
              <input type="number" className="prop-input" value={selectedNode.layout.x} onChange={(e) => handleLayoutChange('x', e.target.value)} />
            </div>
            <div className="prop-row">
              <span className="prop-label">Y</span>
              <input type="number" className="prop-input" value={selectedNode.layout.y} onChange={(e) => handleLayoutChange('y', e.target.value)} />
            </div>
            <div className="prop-row">
              <span className="prop-label">W</span>
              <input type="number" className="prop-input" value={selectedNode.layout.width} onChange={(e) => handleLayoutChange('width', e.target.value)} />
            </div>
            <div className="prop-row">
              <span className="prop-label">H</span>
              <input type="number" className="prop-input" value={selectedNode.layout.height} onChange={(e) => handleLayoutChange('height', e.target.value)} />
            </div>
          </div>

          {/* Style Settings */}
          <div className="prop-section">
            <div className="prop-section-title">Style</div>
            <div className="prop-row">
              <span className="prop-label">Border</span>
              <select className="prop-input" value={selectedNode.style.border || 'Single'} onChange={(e) => updateNodeStyle(selectedNodeId, { border: e.target.value as any })}>
                <option value="Single">Single</option>
                <option value="Double">Double</option>
                <option value="Rounded">Rounded</option>
                <option value="ASCII">ASCII</option>
                <option value="Heavy">Heavy</option>
                <option value="Dashed">Dashed</option>
                <option value="Solid">Solid</option>
                <option value="None">None</option>
              </select>
            </div>

            <div className="prop-row" style={{ marginTop: '8px' }}>
              <span className="prop-label">ANSI</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '4px', flex: 1 }}>
                {['#000000', '#CD0000', '#00CD00', '#CDCD00', '#0000EE', '#CD00CD', '#00CDCD', '#E5E5E5',
                  '#7F7F7F', '#FF0000', '#00FF00', '#FFFF00', '#5C5CFF', '#FF00FF', '#00FFFF', '#FFFFFF'].map(color => (
                  <div 
                    key={color} 
                    onClick={() => updateNodeStyle(selectedNodeId, { bgColor: color })}
                    style={{ width: '100%', aspectRatio: '1/1', backgroundColor: color, cursor: 'pointer', border: '1px solid #333' }}
                    title={`Set Bg to ${color}`}
                  />
                ))}
              </div>
            </div>

            <div className="prop-row" style={{ marginTop: '8px' }}>
              <span className="prop-label">Bg Hex</span>
              <input 
                type="text" 
                className="prop-input" 
                value={selectedNode.style.bgColor || ''} 
                onChange={(e) => updateNodeStyle(selectedNodeId, { bgColor: e.target.value })}
              />
            </div>
            <div className="prop-row">
              <span className="prop-label">Fg Hex</span>
              <input 
                type="text" 
                className="prop-input" 
                value={selectedNode.style.fgColor || ''} 
                onChange={(e) => updateNodeStyle(selectedNodeId, { fgColor: e.target.value })}
              />
            </div>
            <div className="prop-row">
              <span className="prop-label">Padding</span>
              <input 
                type="number" 
                className="prop-input" 
                value={selectedNode.style.padding || 0} 
                onChange={(e) => updateNodeStyle(selectedNodeId, { padding: parseInt(e.target.value, 10) })} 
              />
            </div>
          </div>

          {/* Content (For specific types) */}
          {(selectedNode.type === 'Table' || selectedNode.type === 'List' || selectedNode.type === 'Label') && (
            <div className="prop-section">
              <div className="prop-section-title">Content</div>
              {selectedNode.type === 'Table' && (
                <div className="prop-row">
                  <span className="prop-label">Header</span>
                  <textarea className="prop-input" style={{ resize: 'vertical' }} value="['PID', 'NAME', 'CPU%']" readOnly />
                </div>
              )}
              <div className="prop-row">
                <span className="prop-label">Data Bind</span>
                <input type="text" className="prop-input" value="process_data" readOnly />
              </div>
            </div>
          )}

        </div>
      )}

      {activeTab !== 'Properties' && (
        <div style={{ padding: '20px', color: 'var(--text-secondary)', textAlign: 'center' }}>
          Not implemented in MVP
        </div>
      )}
    </div>
  );
};

