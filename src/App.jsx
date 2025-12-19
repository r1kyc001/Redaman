import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import {
    ReactFlow,
    Controls,
    Background,
    applyNodeChanges,
    applyEdgeChanges,
    addEdge,
    MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import PropertiesPanel from './components/PropertiesPanel';
import ResultsPanel from './components/ResultsPanel';
import ComponentSummary from './components/ComponentSummary';
import OltNode from './components/nodes/OltNode';
import OdcNode from './components/nodes/OdcNode';
import OdpNode from './components/nodes/OdpNode';
import SplitterNode from './components/nodes/SplitterNode';
import FiberEdge from './components/edges/FiberEdge';
import { calculateTopologyLoss } from './utils/lossCalculator';

const nodeTypes = {
    olt: OltNode,
    odc: OdcNode,
    odp: OdpNode,
    splitter: SplitterNode,
};

const edgeTypes = {
    fiber: FiberEdge,
};

const initialNodes = [];
const initialEdges = [];

function App() {
    const [nodes, setNodes] = useState(initialNodes);
    const [edges, setEdges] = useState(initialEdges);
    const [selectedNode, setSelectedNode] = useState(null);
    const [selectedEdge, setSelectedEdge] = useState(null);
    const [nodeIdCounter, setNodeIdCounter] = useState(1);

    // Ref for ReactFlow wrapper (for export)
    const reactFlowWrapper = useRef(null);

    // Calculate all losses in topology
    const lossResults = useMemo(() => {
        return calculateTopologyLoss(nodes, edges);
    }, [nodes, edges]);

    // Update nodes with calculated inputPower
    useEffect(() => {
        if (Object.keys(lossResults.nodePowers).length > 0) {
            setNodes((nds) =>
                nds.map((node) => {
                    const powerData = lossResults.nodePowers[node.id];
                    if (powerData && powerData.inputPower !== node.data.inputPower) {
                        return {
                            ...node,
                            data: {
                                ...node.data,
                                inputPower: powerData.inputPower,
                            },
                        };
                    }
                    return node;
                })
            );
        }
    }, [lossResults.nodePowers]);

    // Handle node changes
    const onNodesChange = useCallback(
        (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
        []
    );

    // Handle edge changes
    const onEdgesChange = useCallback(
        (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
        []
    );

    // Handle new connections
    const onConnect = useCallback(
        (params) => {
            const newEdge = {
                ...params,
                id: `edge-${params.source}-${params.target}-${params.sourceHandle || 'default'}`,
                type: 'fiber',
                data: {
                    panjangMeter: 100,
                    lossPerKm: 0.35,
                },
                animated: true,
                style: { stroke: '#6366f1', strokeWidth: 3 },
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: '#6366f1',
                },
            };
            setEdges((eds) => addEdge(newEdge, eds));
        },
        []
    );

    // Handle node selection
    const onNodeClick = useCallback((event, node) => {
        setSelectedNode(node);
        setSelectedEdge(null);
    }, []);

    // Handle edge selection
    const onEdgeClick = useCallback((event, edge) => {
        setSelectedEdge(edge);
        setSelectedNode(null);
    }, []);

    // Handle canvas click (deselect)
    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
        setSelectedEdge(null);
    }, []);

    // Add new node from sidebar
    const addNode = useCallback((type, label, data = {}) => {
        const newNode = {
            id: `${type}-${nodeIdCounter}`,
            type: type,
            position: { x: 250 + Math.random() * 200, y: 100 + Math.random() * 200 },
            data: {
                label: `${label} ${nodeIdCounter}`,
                ...data,
            },
        };
        setNodes((nds) => [...nds, newNode]);
        setNodeIdCounter((prev) => prev + 1);
    }, [nodeIdCounter]);

    // Update node data
    const updateNodeData = useCallback((nodeId, newData) => {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId
                    ? { ...node, data: { ...node.data, ...newData } }
                    : node
            )
        );
        setSelectedNode((prev) =>
            prev && prev.id === nodeId
                ? { ...prev, data: { ...prev.data, ...newData } }
                : prev
        );
    }, []);

    // Update edge data
    const updateEdgeData = useCallback((edgeId, newData) => {
        setEdges((eds) =>
            eds.map((edge) =>
                edge.id === edgeId
                    ? { ...edge, data: { ...edge.data, ...newData } }
                    : edge
            )
        );
        setSelectedEdge((prev) =>
            prev && prev.id === edgeId
                ? { ...prev, data: { ...prev.data, ...newData } }
                : prev
        );
    }, []);

    // Delete selected node
    const deleteSelectedNode = useCallback(() => {
        if (selectedNode) {
            setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
            setEdges((eds) => eds.filter(
                (e) => e.source !== selectedNode.id && e.target !== selectedNode.id
            ));
            setSelectedNode(null);
        }
    }, [selectedNode]);

    // Delete selected edge
    const deleteSelectedEdge = useCallback(() => {
        if (selectedEdge) {
            setEdges((eds) => eds.filter((e) => e.id !== selectedEdge.id));
            setSelectedEdge(null);
        }
    }, [selectedEdge]);

    // Load topology from file
    const handleLoadTopology = useCallback((loadedNodes, loadedEdges) => {
        // Reconstruct nodes with proper structure
        const reconstructedNodes = loadedNodes.map(node => ({
            ...node,
            data: { ...node.data },
        }));

        // Reconstruct edges with proper structure
        const reconstructedEdges = loadedEdges.map(edge => ({
            ...edge,
            type: 'fiber',
            animated: true,
            style: { stroke: '#6366f1', strokeWidth: 3 },
            markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#6366f1',
            },
        }));

        setNodes(reconstructedNodes);
        setEdges(reconstructedEdges);

        // Update counter to avoid ID conflicts
        const maxId = Math.max(
            ...loadedNodes.map(n => {
                const match = n.id.match(/-(\d+)$/);
                return match ? parseInt(match[1]) : 0;
            }),
            0
        );
        setNodeIdCounter(maxId + 1);
    }, []);

    return (
        <div className="w-screen h-screen flex overflow-hidden">
            {/* Sidebar - Component Library */}
            <Sidebar onAddNode={addNode} />

            {/* Main Canvas */}
            <div className="flex-1 relative" ref={reactFlowWrapper}>
                {/* Header with Toolbar */}
                <div className="absolute top-0 left-0 right-0 z-10 glass px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                                Kalkulator Redaman FTTH
                            </h1>
                            <p className="text-sm text-slate-400 mt-1">
                                Desain topologi OLT → ODC → Splitter → ODP
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <Toolbar
                                nodes={nodes}
                                edges={edges}
                                onLoadTopology={handleLoadTopology}
                                reactFlowWrapper={reactFlowWrapper}
                            />
                            {lossResults.hasOlt && (
                                <div className="glass-dark px-4 py-2 rounded-xl">
                                    <span className="text-slate-400 text-sm">Daya OLT:</span>
                                    <span className="ml-2 text-lg font-semibold text-green-400">
                                        {lossResults.oltPower} dBm
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ReactFlow Canvas */}
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    onNodeClick={onNodeClick}
                    onEdgeClick={onEdgeClick}
                    onPaneClick={onPaneClick}
                    nodeTypes={nodeTypes}
                    edgeTypes={edgeTypes}
                    fitView
                    className="bg-transparent"
                    defaultEdgeOptions={{
                        type: 'fiber',
                        animated: true,
                    }}
                >
                    <Controls
                        className="!bg-slate-800/90 !border-indigo-500/30 !rounded-xl"
                    />
                    <Background
                        variant="dots"
                        gap={20}
                        size={1}
                        color="#334155"
                    />
                </ReactFlow>

                {/* Instructions overlay when empty */}
                {nodes.length === 0 && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="glass-dark px-8 py-6 rounded-2xl text-center animate-float">
                            <div className="text-4xl mb-4">🔌</div>
                            <h2 className="text-xl font-semibold text-slate-200 mb-2">
                                Mulai Desain Topologi
                            </h2>
                            <p className="text-slate-400 max-w-md">
                                Klik komponen di sidebar kiri untuk menambahkannya ke canvas.
                                Hubungkan node dengan drag dari titik koneksi.
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Right Panel */}
            <div className="w-80 glass-dark border-l border-indigo-500/20 flex flex-col overflow-hidden">
                {/* Properties Panel */}
                <PropertiesPanel
                    selectedNode={selectedNode}
                    selectedEdge={selectedEdge}
                    onUpdateNode={updateNodeData}
                    onUpdateEdge={updateEdgeData}
                    onDeleteNode={deleteSelectedNode}
                    onDeleteEdge={deleteSelectedEdge}
                />

                {/* Results Panel */}
                <ResultsPanel lossResults={lossResults} />

                {/* Component Summary (Shopping List) */}
                <ComponentSummary nodes={nodes} />
            </div>
        </div>
    );
}

export default App;
