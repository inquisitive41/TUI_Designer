import React, { useState } from 'react';
import { useProjectStore } from '../../core/state/projectStore';
import { TextualExporter } from '../../core/exporters/TextualExporter';

export const BottomPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Live Code');
  const { project } = useProjectStore();

  const tabs = ['Problems', 'Terminal', 'Live Code'];

  return (
    <div className="ide-bottom-panel">
      <div className="tabs-header" style={{ padding: '0 8px' }}>
        {tabs.map(t => (
          <button 
            key={t}
            className={`tab-btn ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="panel-content" style={{ padding: 0, overflow: 'auto', flex: 1, backgroundColor: '#1e1e1e' }}>
        {activeTab === 'Live Code' && project && (
          <pre style={{ margin: 0, padding: '12px', color: '#d4d4d4', fontFamily: 'monospace', fontSize: '13px', whiteSpace: 'pre-wrap' }}>
            <code>{TextualExporter.generate(project)}</code>
          </pre>
        )}
        {activeTab === 'Terminal' && (
          <div style={{ padding: '12px', color: '#a9b1d6', fontFamily: 'monospace', fontSize: '13px' }}>
            $ tui-studio run project...
          </div>
        )}
        {activeTab === 'Problems' && (
          <div style={{ padding: '12px', color: 'var(--text-secondary)', fontSize: '13px' }}>
            No problems found.
          </div>
        )}
      </div>
    </div>
  );
};
