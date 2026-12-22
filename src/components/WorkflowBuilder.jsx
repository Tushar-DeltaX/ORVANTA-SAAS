import React, { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  addEdge,
  useEdgesState,
  useNodesState,
  MarkerType,
} from '@xyflow/react';
import { Activity, Bell, Check, CirclePlay, Clock3, Mail, Plus, Settings2, Sparkles, Trash2, Workflow } from 'lucide-react';

const initialNodes = [
  { id: '1', type: 'orvanta', position: { x: 40, y: 120 }, data: { label: 'New customer', kind: 'Trigger', icon: 'users', status: 'idle' } },
  { id: '2', type: 'orvanta', position: { x: 300, y: 120 }, data: { label: 'Create CRM profile', kind: 'Action', icon: 'database', status: 'idle' } },
  { id: '3', type: 'orvanta', position: { x: 560, y: 120 }, data: { label: 'Send welcome email', kind: 'Action', icon: 'mail', status: 'idle' } },
  { id: '4', type: 'orvanta', position: { x: 820, y: 120 }, data: { label: 'Assign follow-up', kind: 'Action', icon: 'check', status: 'idle' } },
];
const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#2cc986', strokeWidth: 1.7 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2cc986' } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#2cc986', strokeWidth: 1.7 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2cc986' } },
  { id: 'e3-4', source: '3', target: '4', animated: true, style: { stroke: '#2cc986', strokeWidth: 1.7 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2cc986' } },
];

function NodeIcon({ icon }) {
  const common = { size: 15, strokeWidth: 1.8 };
  if (icon === 'mail') return <Mail {...common} />;
  if (icon === 'check') return <Check {...common} />;
  if (icon === 'bell') return <Bell {...common} />;
  if (icon === 'sparkles') return <Sparkles {...common} />;
  if (icon === 'database') return <Activity {...common} />;
  return <Workflow {...common} />;
}

function OrvantaNode({ data, selected }) {
  return (
    <div className={`flow-node ${selected ? 'is-selected' : ''} ${data.status === 'done' ? 'is-done' : ''} ${data.status === 'running' ? 'is-running' : ''}`}>
      <Handle type="target" position={Position.Left} />
      <div className="flow-node-icon"><NodeIcon icon={data.icon} /></div>
      <div className="flow-node-copy"><span>{data.kind}</span><strong>{data.label}</strong></div>
      {data.status === 'done' && <Check size={14} className="flow-node-check" />}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { orvanta: OrvantaNode };

export default function WorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selected, setSelected] = useState(null);
  const [flowInstance, setFlowInstance] = useState(null);
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState(['Workflow is ready to test.', 'All actions are simulated in this demo.']);

  const onConnect = useCallback((connection) => setEdges((eds) => addEdge({ ...connection, animated: true, style: { stroke: '#2cc986', strokeWidth: 1.7 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#2cc986' } }, eds)), [setEdges]);
  const onNodeClick = useCallback((_, node) => setSelected(node), []);

  const addNode = (kind, label, icon) => {
    const id = `${Date.now()}`;
    const newNode = { id, type: 'orvanta', position: { x: 150 + Math.random() * 260, y: 240 + Math.random() * 100 }, data: { label, kind, icon, status: 'idle' } };
    setNodes((current) => [...current, newNode]);
    setSelected(newNode);
    setLogs((current) => [`Added ${label}.`, ...current].slice(0, 5));
  };

  const runWorkflow = async () => {
    if (running || nodes.length === 0) return;
    setRunning(true);
    setLogs(['Simulation started…']);
    setNodes((current) => current.map((node) => ({ ...node, data: { ...node.data, status: 'idle' } })));
    for (let index = 0; index < nodes.length; index += 1) {
      await new Promise((resolve) => window.setTimeout(resolve, 460));
      const currentNode = nodes[index];
      setNodes((current) => current.map((node) => ({ ...node, data: { ...node.data, status: node.id === currentNode.id ? 'done' : node.data.status } })));
      setLogs((current) => [`${currentNode.data.label} — completed`, ...current].slice(0, 5));
    }
    setLogs((current) => ['Workflow simulation completed successfully.', ...current].slice(0, 5));
    setRunning(false);
  };

  const onDrop = (event) => {
    event.preventDefault();
    const raw = event.dataTransfer.getData('application/orvanta-node');
    if (!raw || !flowInstance) return;
    const payload = JSON.parse(raw);
    const position = flowInstance.screenToFlowPosition({ x: event.clientX, y: event.clientY });
    const newNode = { id: `${Date.now()}`, type: 'orvanta', position, data: { ...payload, status: 'idle' } };
    setNodes((current) => [...current, newNode]);
    setSelected(newNode);
    setLogs((current) => [`Added ${payload.label}.`, ...current].slice(0, 5));
  };

  const onDragOver = (event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'move'; };

  const removeSelected = () => {
    if (!selected) return;
    setNodes((current) => current.filter((node) => node.id !== selected.id));
    setEdges((current) => current.filter((edge) => edge.source !== selected.id && edge.target !== selected.id));
    setLogs((current) => [`Removed ${selected.data.label}.`, ...current].slice(0, 5));
    setSelected(null);
  };

  return (
    <div className="workflow-shell">
      <div className="workflow-toolbar">
        <div className="workflow-title"><span className="workflow-title-icon"><Workflow size={17} /></span><div><strong>Customer onboarding</strong><small>Visual workflow builder · Demo</small></div></div>
        <div className="workflow-toolbar-actions">
          <button className="mini-tool" onClick={() => { setNodes(initialNodes); setEdges(initialEdges); setSelected(null); setLogs(['Workflow reset to the sample.']); }} title="Reset workflow"><Clock3 size={15}/><span>Reset</span></button>
          <button className="button button--primary button--sm" onClick={runWorkflow} disabled={running}><CirclePlay size={15}/>{running ? 'Running…' : 'Run workflow'}</button>
        </div>
      </div>
      <div className="workflow-body">
        <aside className="node-library">
          <span className="mini-label">NODE LIBRARY</span>
          <span className="node-library-heading">Triggers</span>
          <button className="library-node" draggable onDragStart={(e) => e.dataTransfer.setData('application/orvanta-node', JSON.stringify({ kind: 'Trigger', label: 'New payment', icon: 'database' }))} onClick={() => addNode('Trigger', 'New payment', 'database')}><span className="library-node-icon"><Activity size={14}/></span>New payment<Plus size={13}/></button>
          <button className="library-node" draggable onDragStart={(e) => e.dataTransfer.setData('application/orvanta-node', JSON.stringify({ kind: 'Trigger', label: 'Task created', icon: 'check' }))} onClick={() => addNode('Trigger', 'Task created', 'check')}><span className="library-node-icon"><Check size={14}/></span>Task created<Plus size={13}/></button>
          <span className="node-library-heading">Actions</span>
          <button className="library-node" draggable onDragStart={(e) => e.dataTransfer.setData('application/orvanta-node', JSON.stringify({ kind: 'Action', label: 'Send notification', icon: 'bell' }))} onClick={() => addNode('Action', 'Send notification', 'bell')}><span className="library-node-icon"><Bell size={14}/></span>Notification<Plus size={13}/></button>
          <button className="library-node" draggable onDragStart={(e) => e.dataTransfer.setData('application/orvanta-node', JSON.stringify({ kind: 'Action', label: 'AI summary', icon: 'sparkles' }))} onClick={() => addNode('Action', 'AI summary', 'sparkles')}><span className="library-node-icon"><Sparkles size={14}/></span>AI summary<Plus size={13}/></button>
          <button className="library-node" draggable onDragStart={(e) => e.dataTransfer.setData('application/orvanta-node', JSON.stringify({ kind: 'Action', label: 'Send email', icon: 'mail' }))} onClick={() => addNode('Action', 'Send email', 'mail')}><span className="library-node-icon"><Mail size={14}/></span>Send email<Plus size={13}/></button>
          <p className="library-hint">Select a node to add it to the canvas. Connect nodes by dragging between handles.</p>
        </aside>
        <div className="workflow-canvas" onDrop={onDrop} onDragOver={onDragOver}>
          <ReactFlow onInit={setFlowInstance} nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onNodeClick={onNodeClick} onPaneClick={() => setSelected(null)} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: 0.18 }} minZoom={0.35} maxZoom={1.4} proOptions={{ hideAttribution: true }}>
            <Background color="#26352c" gap={20} size={1} />
            <Controls showInteractive={false} />
            <MiniMap nodeColor={(node) => node.data.status === 'done' ? '#27c982' : '#294436'} maskColor="rgba(5, 9, 7, .75)" />
          </ReactFlow>
        </div>
        <aside className="node-inspector">
          <div className="inspector-top"><span className="mini-label">{selected ? 'NODE SETTINGS' : 'EXECUTION LOG'}</span>{selected && <button className="icon-only icon-only--small" onClick={removeSelected} aria-label="Remove selected node"><Trash2 size={14}/></button>}</div>
          {selected ? <><strong className="inspector-name">{selected.data.label}</strong><span className="inspector-kind">{selected.data.kind} node</span><div className="inspector-field"><label>Node name</label><input value={nodes.find((n) => n.id === selected.id)?.data.label || ''} onChange={(event) => { const value = event.target.value; setNodes((current) => current.map((node) => node.id === selected.id ? { ...node, data: { ...node.data, label: value } } : node)); setSelected((current) => current ? { ...current, data: { ...current.data, label: value } } : current); }} /></div><div className="inspector-note"><Settings2 size={14}/>Demo configuration only. Production integrations are not connected.</div></> : <><div className="log-list">{logs.map((log, index) => <div className="log-item" key={`${log}-${index}`}><span className="log-dot"/><p>{log}</p></div>)}</div><div className="inspector-note"><Activity size={14}/>Execution results are simulated locally.</div></>}
        </aside>
      </div>
    </div>
  );
}
