import React from 'react';
import { useProjectStore } from '../../core/state/projectStore';

export const ExportModal: React.FC = () => {
  const { exportModalOpen, exportCode, exportLanguage, closeExportModal } = useProjectStore();

  if (!exportModalOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        width: '800px',
        maxWidth: '90vw',
        height: '600px',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
      }}>
        <div style={{
          padding: '16px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Export to {exportLanguage}</h2>
          <button 
            onClick={closeExportModal}
            style={{
              background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem'
            }}
          >
            &times;
          </button>
        </div>
        
        <div style={{ flex: 1, padding: '16px', overflow: 'auto', backgroundColor: '#1e1e1e' }}>
          <pre style={{ margin: 0, color: '#d4d4d4', fontFamily: 'monospace', fontSize: '14px', whiteSpace: 'pre-wrap' }}>
            <code>{exportCode}</code>
          </pre>
        </div>
        
        <div style={{
          padding: '16px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button 
            onClick={() => navigator.clipboard.writeText(exportCode)}
            style={{
              padding: '8px 16px',
              backgroundColor: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              borderRadius: '4px'
            }}
          >
            Copy to Clipboard
          </button>
          <button 
            onClick={closeExportModal}
            style={{
              padding: '8px 16px',
              backgroundColor: 'var(--accent-primary)',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              borderRadius: '4px'
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
