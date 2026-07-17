import React from 'react';

export const StatusBar: React.FC = () => {
  return (
    <div className="ide-statusbar">
      <span>Ready</span>
      <div style={{ flex: 1 }} />
      <span>TUI Studio Designer 1.0</span>
    </div>
  );
};
