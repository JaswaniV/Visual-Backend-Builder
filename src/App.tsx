import React, { useCallback, useMemo } from 'react';
import { ReactFlow, Background, useNodesState, useEdgesState, addEdge, type Connection, type Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import EntityNode from './components/EntityNode';

const initialNodes = [
  {
    id: '1',
    type: 'entity',
    position: { x: 250, y: 100 },
    data: { name: 'User', fields: [] },
  },
];

const initialEdges: Edge[] = [];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const nodeTypes = useMemo(() => ({ entity: EntityNode }), []);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const addEntity = useCallback(() => {
    const newNode = {
      id: Date.now().toString(),
      type: 'entity',
      position: { x: Math.random() * 200 + 100, y: Math.random() * 200 + 100 },
      data: { name: 'NewEntity', fields: [] },
    };
    setNodes((nds) => [...nds, newNode]);
  }, [setNodes]);

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ 
        height: '60px', 
        backgroundColor: 'var(--bg-panel)',
        borderBottom: '1px solid var(--grid-line)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        justifyContent: 'space-between'
      }}>
        <h1 style={{ margin: 0, fontSize: '18px', color: 'var(--text-primary)', fontWeight: 600 }}>Visual Backend Builder</h1>
        <button 
          onClick={addEntity}
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--text-primary)',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            fontWeight: 500,
            fontSize: '14px'
          }}
        >
          + Add Entity
        </button>
      </header>
      <div style={{ flex: 1, position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#33312F" gap={20} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}
