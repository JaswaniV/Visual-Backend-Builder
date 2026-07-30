import React from 'react';
import { ReactFlow, Background } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ 
        height: '60px', 
        backgroundColor: 'var(--bg-panel)',
        borderBottom: '1px solid var(--grid-line)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <h1 style={{ margin: 0, fontSize: '18px', color: 'var(--text-primary)', fontWeight: 600 }}>Visual Backend Builder</h1>
      </header>
      <div style={{ flex: 1, position: 'relative' }}>
        <ReactFlow>
          <Background color="#33312F" gap={20} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
