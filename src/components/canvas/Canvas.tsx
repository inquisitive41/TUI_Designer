import React, { useEffect, useRef } from 'react';
import { useProjectStore, generateUUID } from '../../core/state/projectStore';
import type { BaseNode, ChartNode, NodeType, UUID } from '../../core/dom/types';
import { getTemplateSubtree } from '../../core/templates/templateRegistry';
import { X } from 'lucide-react';

export const Canvas: React.FC = () => {
  const { initProject, project, selectNode, selectedNodeId, addNode, updateNodeLayout, showGrid } = useProjectStore();
  const canvasRef = useRef<HTMLDivElement>(null);
  const CELL_WIDTH = 8;
  const CELL_HEIGHT = 16;

  useEffect(() => {
    if (!project) {
      initProject();
    }
  }, [project, initProject]);

  if (!project) return null;

  const rootNode = project.nodes[project.rootId];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent, targetNodeId: UUID) => {
    e.preventDefault();
    e.stopPropagation();
    
    const widgetType = e.dataTransfer.getData('application/tui-widget-type');
    const dragNodeId = e.dataTransfer.getData('application/tui-drag-node-id');

    if (dragNodeId) return; // Simple drag update handled elsewhere
    if (!widgetType) return;
    
    const canvasRect = canvasRef.current!.getBoundingClientRect();
    const newX = Math.max(0, Math.floor((e.clientX - canvasRect.left) / CELL_WIDTH));
    const newY = Math.max(0, Math.floor((e.clientY - canvasRect.top) / CELL_HEIGHT));

    if (widgetType.startsWith('Template:')) {
      const templateName = widgetType.replace('Template:', '');
      const subtree = getTemplateSubtree(templateName);
      if (subtree) {
        useProjectStore.getState().addTemplateSubtree(subtree.nodes, subtree.rootId, targetNodeId, newX, newY);
      }
      return;
    }

    let type: NodeType = widgetType;
    if (widgetType.includes('Chart')) type = 'Chart';
    else if (widgetType === 'Text' || widgetType === 'Label') type = 'Label';
    else if (widgetType === 'Window' || widgetType === 'Container' || widgetType === 'Frame' || widgetType === 'Dialog') type = 'Window';
    else if (widgetType === 'Panel') type = 'Panel';
    else if (widgetType === 'Text Input' || widgetType === 'Input') type = 'Input';
    else if (widgetType === 'List') type = 'List';
    else if (widgetType === 'Table') type = 'Table';
    else if (widgetType === 'Progress') type = 'Table';

    const newNode: BaseNode = {
      uuid: generateUUID(),
      name: `New ${type}`,
      type: type as any,
      parentId: targetNodeId,
      children: [],
      layout: { x: newX, y: newY, width: 10, height: 3 },
      style: { bgColor: 'transparent', fgColor: '#A9B1D6', border: 'Single' },
      properties: {},
      events: {},
      state: 'Normal',
      visible: true,
      version: 1
    };

    if (type === 'Chart') {
      (newNode as any).chartData = { categories: [], series: [] };
      (newNode as any).chartOptions = { chartType: 'line' };
    }

    addNode(newNode as any, targetNodeId);
  };

  const renderWidgetVisual = (node: BaseNode) => {
    switch(node.type) {
      case 'Chart': {
        const cNode = node as ChartNode;
        if (!cNode.chartData) return null;
        return (
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
            {cNode.chartData.series?.map((s: any, idx: number) => (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                <div style={{ color: s.color, fontSize: '10px' }}>{s.name}</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', height: '100%', gap: '2px', width: '100%' }}>
                  {s.data.map((val: number, i: number) => (
                    <div key={i} style={{ flex: 1, backgroundColor: s.color, height: `${val}%` }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        );
      }
      case 'Table':
        if (node.name.toLowerCase().includes('progress') || node.layout.height === 5) {
           return (
             <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                 <span>CPU Usage: 74%</span>
               </div>
               <div style={{ width: '100%', height: '12px', backgroundColor: '#161925', border: '1px solid #2b2f42' }}>
                 <div style={{ width: '74%', height: '100%', backgroundColor: '#3d59a1' }}></div>
               </div>
             </div>
           );
        }
        return (
          <div style={{ fontFamily: 'var(--font-canvas)', fontSize: '11px', color: '#a9b1d6', width: '100%' }}>
            <div style={{ display: 'flex', borderBottom: '1px solid #2b2f42', paddingBottom: '4px', marginBottom: '4px', color: '#7aa2f7' }}>
              <div style={{ width: '40px' }}>PID</div>
              <div style={{ flex: 1 }}>NAME</div>
              <div style={{ width: '50px' }}>CPU%</div>
              <div style={{ width: '50px' }}>MEM%</div>
            </div>
            {['1353 neto', '1355 htop', '1356 node', '1399 bash'].map((row, i) => {
              const [pid, name] = row.split(' ');
              return (
                <div key={pid} style={{ display: 'flex', padding: '2px 0', backgroundColor: i === 0 ? '#3d59a1' : 'transparent' }}>
                  <div style={{ width: '40px' }}>{pid}</div>
                  <div style={{ flex: 1 }}>{name}</div>
                  <div style={{ width: '50px' }}>0.5</div>
                  <div style={{ width: '50px' }}>1.2</div>
                </div>
              )
            })}
          </div>
        );
      case 'List':
        return (
          <div style={{ fontFamily: 'var(--font-canvas)', fontSize: '11px', color: '#a9b1d6', width: '100%', textAlign: 'left' }}>
            <div style={{ padding: '2px 0' }}>• Asarps</div>
            <div style={{ padding: '2px 0' }}>• Hosne User</div>
            <div style={{ padding: '2px 0' }}>• Atteanes</div>
          </div>
        );
      case 'Input':
        return (
          <div style={{ fontFamily: 'var(--font-canvas)', fontSize: '11px', color: '#fff', width: '100%', borderBottom: '1px solid #7aa2f7', paddingBottom: '2px', textAlign: 'left' }}>
            Enter text<span style={{ animation: 'blink 1s step-end infinite', backgroundColor: '#fff', color: '#000' }}>_</span>
          </div>
        );
      case 'Button':
        return (
          <div style={{ width: '100%', textAlign: 'center', backgroundColor: '#3d59a1', color: 'white', padding: '2px 0', borderRadius: '2px' }}>
            {node.name}
          </div>
        )
      default:
        return null;
    }
  };

  const renderNode = (nodeId: UUID) => {
    const node = project.nodes[nodeId];
    if (!node) return null;
    
    const isSelected = selectedNodeId === node.uuid;

    const onNodeDragStart = (e: React.DragEvent) => {
      e.stopPropagation();
      e.dataTransfer.setData('application/tui-drag-node-id', node.uuid);
      const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
      const offsetX = e.clientX - rect.left;
      const offsetY = e.clientY - rect.top;
      e.dataTransfer.setData('application/tui-offset-x', offsetX.toString());
      e.dataTransfer.setData('application/tui-offset-y', offsetY.toString());
    };

    const onNodeDragEnd = (e: React.DragEvent) => {
      e.stopPropagation();
      if (!node.parentId || !canvasRef.current) return;
      const canvasRect = canvasRef.current.getBoundingClientRect();
      const offsetX = Number(e.dataTransfer.getData('application/tui-offset-x') || 0);
      const offsetY = Number(e.dataTransfer.getData('application/tui-offset-y') || 0);
      const newX = Math.max(0, Math.floor((e.clientX - canvasRect.left - offsetX) / CELL_WIDTH));
      const newY = Math.max(0, Math.floor((e.clientY - canvasRect.top - offsetY) / CELL_HEIGHT));
      updateNodeLayout(node.uuid, { x: newX, y: newY });
    };

    const handleResize = (e: React.MouseEvent, direction: string) => {
      e.stopPropagation();
      const startX = e.clientX;
      const startY = e.clientY;
      const startW = node.layout.width as number;
      const startH = node.layout.height as number;

      const onMouseMove = (moveEvent: MouseEvent) => {
        const dx = Math.floor((moveEvent.clientX - startX) / CELL_WIDTH);
        const dy = Math.floor((moveEvent.clientY - startY) / CELL_HEIGHT);
        if (direction === 'se') {
          updateNodeLayout(node.uuid, { width: Math.max(2, startW + dx), height: Math.max(1, startH + dy) });
        } else if (direction === 'e') {
          updateNodeLayout(node.uuid, { width: Math.max(2, startW + dx) });
        } else if (direction === 's') {
          updateNodeLayout(node.uuid, { height: Math.max(1, startH + dy) });
        }
      };

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    const isContainer = node.type === 'Window' || node.type === 'Panel';

    return (
      <div 
        key={node.uuid}
        draggable
        onDragStart={onNodeDragStart}
        onDragEnd={onNodeDragEnd}
        onClick={(e) => { e.stopPropagation(); selectNode(node.uuid); }}
        onDragOver={isContainer ? handleDragOver : undefined}
        onDrop={isContainer ? (e) => handleDrop(e, node.uuid) : undefined}
        style={{
          position: 'absolute',
          left: `${node.layout.x * CELL_WIDTH}px`,
          top: `${node.layout.y * CELL_HEIGHT}px`,
          width: `${node.layout.width * CELL_WIDTH}px`,
          height: `${node.layout.height * CELL_HEIGHT}px`,
          border: isSelected ? '2px solid var(--accent-hover)' : '1px solid #3d59a1',
          borderRadius: '4px',
          padding: '8px',
          backgroundColor: node.style.bgColor !== 'transparent' ? node.style.bgColor : 'rgba(10,11,16,0.8)',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'grab',
          boxSizing: 'border-box',
          zIndex: node.layout.zIndex || 1,
        }}
      >
        {isContainer && (
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: '#7aa2f7', fontSize: '11px' }}>
            <span style={{ backgroundColor: 'var(--bg-primary)', padding: '0 8px', marginTop: '-15px' }}>{node.name}</span>
          </div>
        )}
        
        {renderWidgetVisual(node)}

        {node.children && node.children.length > 0 && (
          <div style={{ position: 'relative', flex: 1, pointerEvents: 'none' }}>
             <div style={{ pointerEvents: 'auto', position: 'absolute', inset: 0 }}>
               {node.children.map(renderNode)}
             </div>
          </div>
        )}

        {isSelected && (
          <>
            <div style={{ position: 'absolute', top: -20, left: '50%', transform: 'translateX(-50%)', color: 'var(--accent-hover)', fontSize: '10px' }}>W: {node.layout.width}</div>
            <div style={{ position: 'absolute', bottom: -20, left: '50%', transform: 'translateX(-50%)', color: 'var(--accent-hover)', fontSize: '10px' }}>W: {node.layout.width}</div>
            <div style={{ position: 'absolute', left: -30, top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-hover)', fontSize: '10px' }}>X: {node.layout.x}</div>
            <div style={{ position: 'absolute', right: -30, top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-hover)', fontSize: '10px' }}>H: {node.layout.height}</div>

            <div 
              onMouseDown={(e) => handleResize(e, 'e')}
              style={{ position: 'absolute', right: -4, top: '50%', width: 8, height: 8, backgroundColor: 'var(--accent-hover)', cursor: 'ew-resize', borderRadius: '50%' }} 
            />
            <div 
              onMouseDown={(e) => handleResize(e, 's')}
              style={{ position: 'absolute', bottom: -4, left: '50%', width: 8, height: 8, backgroundColor: 'var(--accent-hover)', cursor: 'ns-resize', borderRadius: '50%' }} 
            />
            <div 
              onMouseDown={(e) => handleResize(e, 'se')}
              style={{ position: 'absolute', bottom: -4, right: -4, width: 8, height: 8, backgroundColor: 'var(--accent-hover)', cursor: 'nwse-resize', borderRadius: '50%' }} 
            />
          </>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, backgroundColor: 'var(--bg-primary)', overflow: 'hidden' }}>
      <div className="tabs-header">
        <button className="tab-btn active" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          dashboard.tui* <X size={12} />
        </button>
        <button className="tab-btn" style={{ color: 'var(--text-secondary)' }}>app.py</button>
        <button className="tab-btn" style={{ color: 'var(--text-secondary)' }}>TUI Preview</button>
      </div>

      <div className="ide-canvas-area" onClick={() => selectNode(null)} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
        <div 
          ref={canvasRef}
          onClick={(e) => { e.stopPropagation(); selectNode(rootNode.uuid); }}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, rootNode.uuid)}
          style={{
            width: `${project.terminalWidth * CELL_WIDTH}px`,
            height: `${project.terminalHeight * CELL_HEIGHT}px`,
            position: 'relative',
            fontFamily: 'var(--font-canvas)',
            backgroundColor: '#000000',
            boxShadow: '0 0 50px rgba(0,0,0,0.8)',
            border: '1px solid #333',
            overflow: 'hidden',
            backgroundImage: showGrid ? `radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)` : 'none',
            backgroundSize: `${CELL_WIDTH}px ${CELL_HEIGHT}px`
          }}
        >
          <div style={{ position: 'absolute', top: -30, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.3)', fontSize: '12px', fontFamily: 'monospace' }}>
            {project.terminalWidth} × {project.terminalHeight}
          </div>

          <div style={{ position: 'absolute', inset: 0 }}>
            {rootNode.children.map(renderNode)}
          </div>
        </div>
      </div>
    </div>
  );
};
