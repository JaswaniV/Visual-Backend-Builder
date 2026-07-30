import React from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { EntityData } from '../types';

export default function EntityNode({ id, data, selected }: NodeProps<EntityData>) {
  return (
    <div style={{
      background: 'var(--bg-panel)',
      border: `1px solid ${selected ? 'var(--accent-primary)' : 'var(--grid-line)'}`,
      borderRadius: '4px',
      minWidth: '200px',
      fontFamily: 'var(--font-mono)',
      color: 'var(--text-primary)',
      boxShadow: selected ? '0 0 0 1px var(--accent-primary)' : 'none',
    }}>
      <Handle type="target" position={Position.Top} style={{ background: 'var(--accent-secondary)' }} />
      
      <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--grid-line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#2A2928', borderTopLeftRadius: '3px', borderTopRightRadius: '3px' }}>
        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{data.name}</div>
        <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>ID: {id}</div>
      </div>
      
      <div style={{ padding: '12px' }}>
        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>No fields yet</div>
      </div>
      
      <Handle type="source" position={Position.Bottom} style={{ background: 'var(--accent-secondary)' }} />
    </div>
  );
}
