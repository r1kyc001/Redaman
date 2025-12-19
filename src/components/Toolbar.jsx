import { Save, FolderOpen, Image } from 'lucide-react';
import { toPng } from 'html-to-image';
import { useCallback, useRef } from 'react';
import { getNodesBounds, getViewportForBounds } from '@xyflow/react';

function Toolbar({ nodes, edges, onLoadTopology, reactFlowWrapper }) {
    const fileInputRef = useRef(null);

    // Save topology to JSON file
    const handleSave = useCallback(() => {
        const topology = {
            version: '1.0',
            createdAt: new Date().toISOString(),
            nodes: nodes.map(node => ({
                id: node.id,
                type: node.type,
                position: node.position,
                data: {
                    label: node.data.label,
                    power: node.data.power,
                    splitterType: node.data.splitterType,
                    rasio: node.data.rasio,
                    loss: node.data.loss,
                    lossKecil: node.data.lossKecil,
                    lossBesar: node.data.lossBesar,
                    splitterRasio: node.data.splitterRasio,
                },
            })),
            edges: edges.map(edge => ({
                id: edge.id,
                source: edge.source,
                target: edge.target,
                sourceHandle: edge.sourceHandle,
                targetHandle: edge.targetHandle,
                data: edge.data,
            })),
        };

        const blob = new Blob([JSON.stringify(topology, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `topologi-ftth-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [nodes, edges]);

    // Load topology from JSON file
    const handleLoad = useCallback((event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const topology = JSON.parse(e.target.result);
                if (topology.nodes && topology.edges) {
                    onLoadTopology(topology.nodes, topology.edges);
                } else {
                    alert('Format file tidak valid!');
                }
            } catch (error) {
                alert('Gagal membaca file: ' + error.message);
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    }, [onLoadTopology]);

    // Export to PNG - capture ALL nodes
    const handleExportImage = useCallback(() => {
        if (!reactFlowWrapper?.current) {
            alert('Canvas tidak ditemukan!');
            return;
        }

        if (nodes.length === 0) {
            alert('Tidak ada komponen untuk di-export!');
            return;
        }

        const flowElement = reactFlowWrapper.current.querySelector('.react-flow__viewport');
        if (!flowElement) {
            alert('ReactFlow viewport tidak ditemukan!');
            return;
        }

        // Calculate bounds of all nodes
        const nodesBounds = getNodesBounds(nodes);

        // Add padding around the bounds
        const padding = 100;
        const imageWidth = nodesBounds.width + padding * 2;
        const imageHeight = nodesBounds.height + padding * 2;

        // Get viewport transform to fit all nodes
        const viewport = getViewportForBounds(
            nodesBounds,
            imageWidth,
            imageHeight,
            0.5,  // minZoom
            2,    // maxZoom
            padding
        );

        toPng(flowElement, {
            backgroundColor: '#0f172a',
            quality: 1,
            pixelRatio: 2,
            width: imageWidth,
            height: imageHeight,
            style: {
                width: `${imageWidth}px`,
                height: `${imageHeight}px`,
                transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
            },
        })
            .then((dataUrl) => {
                const a = document.createElement('a');
                a.href = dataUrl;
                a.download = `topologi-ftth-${new Date().toISOString().slice(0, 10)}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
            })
            .catch((error) => {
                console.error('Export error:', error);
                alert('Gagal export gambar: ' + error.message);
            });
    }, [reactFlowWrapper, nodes]);

    return (
        <div className="flex items-center gap-2">
            {/* Save Button */}
            <button
                onClick={handleSave}
                className="flex items-center gap-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors"
                title="Simpan Topologi (JSON)"
            >
                <Save className="w-4 h-4" />
                <span className="hidden sm:inline">Simpan</span>
            </button>

            {/* Load Button */}
            <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
                title="Buka File Topologi"
            >
                <FolderOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Buka</span>
            </button>
            <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleLoad}
                className="hidden"
            />

            {/* Export Image Button */}
            <button
                onClick={handleExportImage}
                className="flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-medium transition-colors"
                title="Export ke Gambar (PNG)"
            >
                <Image className="w-4 h-4" />
                <span className="hidden sm:inline">Export PNG</span>
            </button>
        </div>
    );
}

export default Toolbar;
