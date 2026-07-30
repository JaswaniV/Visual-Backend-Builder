import React, { useState } from 'react';
import { Handle, Position, type NodeProps, useReactFlow } from '@xyflow/react';
import type { EntityData, FieldType } from '../types';

const FIELD_TYPES: FieldType[] = ['String', 'Integer', 'Long', 'Boolean', 'Date', 'Double'];

export default function EntityNode({ id, data, selected }: NodeProps<EntityData>) {
  const { setNodes } = useReactFlow();
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(data.name);

  const handleNameSave = () => {
    setIsEditing(false);
    setNodes((nds) => 
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, name: nameInput } };
        }
        return node;
      })
    );
  };

  const addField = () => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          const newField = {
            id: Date.now().toString(),
            name: `field${node.data.fields.length + 1}`,
            type: 'String' as const
          };
          return { ...node, data: { ...node.data, fields: [...node.data.fields, newField] } };
        }
        return node;
      })
    );
  };

  const removeField = (fieldId: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { ...node, data: { ...node.data, fields: node.data.fields.filter(f => f.id !== fieldId) } };
        }
        return node;
      })
    );
  };

  const updateField = (fieldId: string, key: 'name' | 'type', value: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return { 
            ...node, 
            data: { 
              ...node.data, 
              fields: node.data.fields.map(f => f.id === fieldId ? { ...f, [key]: value } : f) 
            } 
          };
        }
        return node;
      })
    );
  };

  const removeEntity = () => {
    if (window.confirm('Are you sure you want to delete this entity?')) {
      setNodes((nds) => nds.filter((node) => node.id !== id));
    }
  };

  return (
    <div style={{
      background: 'var(--bg-panel)',
      border: `1px solid ${selected ? 'var(--accent-primary)' : 'var(--grid-line)'}`,
      borderRadius: '4px',
      minWidth: '240px',
      fontFamily: 'var(--font-mono)',
      color: 'var(--text-primary)',
      boxShadow: selected ? '0 0 0 1px var(--accent-primary)' : 'none',
    }}>
      <Handle type="target" position={Position.Top} style={{ background: 'var(--accent-secondary)' }} />
      
      <div style={{ 
        padding: '8px 12px', 
        borderBottom: '1px solid var(--grid-line)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: '#2A2928', 
        borderTopLeftRadius: '3px', 
        borderTopRightRadius: '3px' 
      }}>
        {isEditing ? (
          <input 
            autoFocus
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onBlur={handleNameSave}
            onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
            style={{
              background: 'var(--bg-dark)',
              color: 'var(--text-primary)',
              border: '1px solid var(--accent-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '14px',
              padding: '2px 4px',
              width: '120px',
              outline: 'none'
            }}
          />
        ) : (
          <div 
            style={{ fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' }}
            onDoubleClick={() => setIsEditing(true)}
            title="Double click to rename"
          >
            {data.name}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>ID: {id.slice(-4)}</div>
          <button 
            onClick={removeEntity}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              fontSize: '12px',
              padding: 0
            }}
            title="Delete entity"
          >
            ✕
          </button>
        </div>
      </div>
      
      <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {data.fields.length === 0 ? (
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>No fields</div>
        ) : (
          data.fields.map(field => (
            <div key={field.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
              <input 
                value={field.name}
                onChange={(e) => updateField(field.id, 'name', e.target.value)}
                style={{
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  border: '1px solid transparent',
                  borderBottom: '1px solid var(--grid-line)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                  width: '90px',
                  outline: 'none',
                  padding: '2px'
                }}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <select
                  value={field.type}
                  onChange={(e) => updateField(field.id, 'type', e.target.value)}
                  style={{
                    background: 'var(--bg-dark)',
                    color: 'var(--accent-primary)',
                    border: '1px solid var(--grid-line)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    padding: '2px',
                    outline: 'none',
                    borderRadius: '2px'
                  }}
                >
                  {FIELD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <button 
                  onClick={() => removeField(field.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '12px',
                    padding: '0 4px'
                  }}
                  title="Remove field"
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
        <button 
          onClick={addField}
          style={{
            marginTop: '4px',
            background: 'var(--bg-dark)',
            border: '1px dashed var(--grid-line)',
            color: 'var(--text-secondary)',
            padding: '4px',
            fontSize: '12px',
            borderRadius: '2px'
          }}
        >
          + Add Field
        </button>
      </div>
      
      <Handle type="source" position={Position.Bottom} style={{ background: 'var(--accent-secondary)' }} />
    </div>
  );
}
