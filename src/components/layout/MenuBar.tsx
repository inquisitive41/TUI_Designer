import React from 'react';

export const MenuBar: React.FC = () => {
  return (
    <div className="ide-menubar">
      <div style={{ display: 'flex', gap: '16px' }}>
        <span style={{ fontWeight: 'bold', color: 'var(--text-active)' }}>TUI Studio</span>
        <span style={{ cursor: 'pointer' }}>File</span>
        <span style={{ cursor: 'pointer' }}>Edit</span>
        <span style={{ cursor: 'pointer' }}>View</span>
        <span style={{ cursor: 'pointer' }}>Export</span>
        <span style={{ cursor: 'pointer' }}>Help</span>
      </div>
    </div>
  );
};
