import React, { useState } from 'react';
import { X, Code, Terminal, Monitor, Laptop, Blocks } from 'lucide-react';
import { useProjectStore } from '../../core/state/projectStore';
import { EXPORTER_REGISTRY } from '../../core/exporters/exporterRegistry';

interface ExportWizardModalProps {
  onClose: () => void;
}

export const ExportWizardModal: React.FC<ExportWizardModalProps> = ({ onClose }) => {
  const { project, updateTargetProfile } = useProjectStore();
  
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPlatform, setSelectedPlatform] = useState<string>('Cross-Platform');
  const [selectedExporterId, setSelectedExporterId] = useState<string>('python-textual');
  const [generatedCode, setGeneratedCode] = useState<string>('');

  const platforms = [
    { id: 'Cross-Platform', name: 'Cross-Platform', icon: <Blocks size={20} /> },
    { id: 'Windows', name: 'Windows Native', icon: <Monitor size={20} /> },
    { id: 'Linux', name: 'Linux Terminal', icon: <Terminal size={20} /> },
    { id: 'Web', name: 'Web Terminal', icon: <Laptop size={20} /> }
  ];

  const handleNextToStep2 = () => {
    // Also auto-update project capabilities based on platform
    if (project) {
      const isWin = selectedPlatform === 'Windows';
      updateTargetProfile({
        id: selectedPlatform.toLowerCase(),
        name: selectedPlatform,
        capabilities: {
          unicode: !isWin, // Windows classic console often struggles with unicode borders
          trueColor: true,
          mouse: true
        }
      });
    }
    setStep(2);
  };

  const handleGenerate = () => {
    const exporter = EXPORTER_REGISTRY.find(e => e.id === selectedExporterId);
    if (exporter && project) {
      setGeneratedCode(exporter.export(project, 'Application'));
      setStep(3);
    }
  };

  const availableExporters = EXPORTER_REGISTRY.filter(e => 
    e.platforms.includes(selectedPlatform) || e.platforms.includes('Cross-Platform')
  );

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        width: '600px', height: '500px',
        backgroundColor: 'var(--bg-panel)',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '16px', borderBottom: '1px solid var(--border-color)'
        }}>
          <h2 style={{ margin: 0, fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code size={20} /> Export Wizard
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {step === 1 && (
            <div>
              <h3 style={{ marginTop: 0 }}>Step 1: Select Target Platform</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                The target platform dictates which languages and frameworks are available, and restricts TUI capabilities (e.g. Unicode support).
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {platforms.map(p => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPlatform(p.id)}
                    style={{
                      border: `1px solid ${selectedPlatform === p.id ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                      borderRadius: '6px', padding: '16px', cursor: 'pointer',
                      backgroundColor: selectedPlatform === p.id ? 'rgba(137, 180, 250, 0.1)' : 'transparent',
                      display: 'flex', alignItems: 'center', gap: '12px'
                    }}
                  >
                    <div style={{ color: selectedPlatform === p.id ? 'var(--accent-primary)' : 'var(--text-secondary)' }}>
                      {p.icon}
                    </div>
                    <span style={{ fontWeight: 500 }}>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ marginTop: 0 }}>Step 2: Language & Framework</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>
                Select an exporter plugin compatible with <strong>{selectedPlatform}</strong>.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {availableExporters.map(e => (
                  <div
                    key={e.id}
                    onClick={() => setSelectedExporterId(e.id)}
                    style={{
                      border: `1px solid ${selectedExporterId === e.id ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                      borderRadius: '6px', padding: '16px', cursor: 'pointer',
                      backgroundColor: selectedExporterId === e.id ? 'rgba(137, 180, 250, 0.1)' : 'transparent',
                    }}
                  >
                    <div style={{ fontWeight: 'bold', fontSize: '15px' }}>{e.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      Language: {e.language} | Mode: {e.mode}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ marginTop: 0, marginBottom: '16px' }}>Step 3: Generated Code</h3>
              <div style={{
                flex: 1, backgroundColor: '#0a0b10', padding: '16px', 
                borderRadius: '6px', overflow: 'auto',
                fontFamily: '"Fira Code", "JetBrains Mono", monospace', fontSize: '12px',
                color: '#a9b1d6', whiteSpace: 'pre'
              }}>
                {generatedCode}
              </div>
            </div>
          )}
        </div>

        <div style={{
          padding: '16px', borderTop: '1px solid var(--border-color)',
          display: 'flex', justifyContent: 'space-between'
        }}>
          {step > 1 ? (
            <button 
              className="btn" 
              onClick={() => setStep((s) => (s - 1) as any)}
              style={{ padding: '6px 16px', backgroundColor: 'var(--bg-lighter)', color: 'var(--text-primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Back
            </button>
          ) : <div></div>}

          {step === 1 && (
            <button 
              className="btn btn-primary" 
              onClick={handleNextToStep2}
              style={{ padding: '6px 16px', backgroundColor: 'var(--accent-primary)', color: '#11111b', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Next
            </button>
          )}

          {step === 2 && (
            <button 
              className="btn btn-primary" 
              onClick={handleGenerate}
              style={{ padding: '6px 16px', backgroundColor: 'var(--accent-primary)', color: '#11111b', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Generate Code
            </button>
          )}

          {step === 3 && (
            <button 
              className="btn btn-primary" 
              onClick={onClose}
              style={{ padding: '6px 16px', backgroundColor: 'var(--accent-primary)', color: '#11111b', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Finish
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
