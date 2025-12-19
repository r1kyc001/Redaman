import { Trash2, Settings, Cable } from 'lucide-react';
import { SPLITTER_SIMETRIS, SPLITTER_ASIMETRIS } from '../data/splitterData';

function PropertiesPanel({
    selectedNode,
    selectedEdge,
    onUpdateNode,
    onUpdateEdge,
    onDeleteNode,
    onDeleteEdge
}) {
    if (!selectedNode && !selectedEdge) {
        return (
            <div className="p-4 border-b border-indigo-500/20">
                <div className="text-center py-8">
                    <Settings className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">
                        Pilih node atau kabel untuk melihat properti
                    </p>
                </div>
            </div>
        );
    }

    // Edge properties
    if (selectedEdge) {
        const panjangMeter = selectedEdge.data?.panjangMeter || 100;
        const lossPerKm = selectedEdge.data?.lossPerKm || 0.35;
        const totalLoss = (panjangMeter / 1000) * lossPerKm;

        return (
            <div className="p-4 border-b border-indigo-500/20">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                        <Cable className="w-4 h-4 text-indigo-400" />
                        Kabel Fiber
                    </h3>
                    <button
                        onClick={onDeleteEdge}
                        className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                        title="Hapus Kabel"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">
                            Panjang Kabel (meter)
                        </label>
                        <input
                            type="number"
                            value={panjangMeter}
                            onChange={(e) => onUpdateEdge(selectedEdge.id, {
                                panjangMeter: parseFloat(e.target.value) || 0
                            })}
                            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                            min="0"
                            step="10"
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-slate-400 mb-1">
                            Loss per Km (dB/km)
                        </label>
                        <input
                            type="number"
                            value={lossPerKm}
                            onChange={(e) => onUpdateEdge(selectedEdge.id, {
                                lossPerKm: parseFloat(e.target.value) || 0.35
                            })}
                            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                            min="0"
                            step="0.05"
                        />
                    </div>

                    <div className="p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
                        <div className="text-xs text-slate-400">Loss Kabel:</div>
                        <div className="text-lg font-bold text-indigo-400">
                            {totalLoss.toFixed(2)} dB
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                            ({(panjangMeter / 1000).toFixed(3)} km × {lossPerKm} dB/km)
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Node properties
    const nodeType = selectedNode.type;
    const nodeData = selectedNode.data || {};

    return (
        <div className="p-4 border-b border-indigo-500/20 overflow-y-auto max-h-[50vh]">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                    <Settings className="w-4 h-4 text-indigo-400" />
                    {nodeData.label || 'Komponen'}
                </h3>
                <button
                    onClick={onDeleteNode}
                    className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
                    title="Hapus Komponen"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>

            <div className="space-y-4">
                {/* Label */}
                <div>
                    <label className="block text-xs text-slate-400 mb-1">Label</label>
                    <input
                        type="text"
                        value={nodeData.label || ''}
                        onChange={(e) => onUpdateNode(selectedNode.id, { label: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                    />
                </div>

                {/* OLT Power */}
                {nodeType === 'olt' && (
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">
                            Daya Transmit (dBm)
                        </label>
                        <input
                            type="number"
                            value={nodeData.power || 5}
                            onChange={(e) => onUpdateNode(selectedNode.id, {
                                power: parseFloat(e.target.value) || 5
                            })}
                            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                            min="-10"
                            max="10"
                            step="0.5"
                        />
                        <p className="text-xs text-slate-500 mt-1">
                            Typical: 3 - 7 dBm
                        </p>
                    </div>
                )}

                {/* ODP Splitter Settings */}
                {nodeType === 'odp' && (
                    <div>
                        <label className="block text-xs text-slate-400 mb-1">
                            Rasio Splitter ODP
                        </label>
                        <select
                            value={nodeData.splitterRasio || '1:8'}
                            onChange={(e) => onUpdateNode(selectedNode.id, { splitterRasio: e.target.value })}
                            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                        >
                            {Object.entries(SPLITTER_SIMETRIS).map(([key, val]) => (
                                <option key={key} value={key}>
                                    {key} - Loss {val.loss} dB ({val.ports} port)
                                </option>
                            ))}
                        </select>
                        <div className="mt-2 p-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
                            <span className="text-xs text-slate-400">Loss Splitter: </span>
                            <span className="font-bold text-purple-400">
                                {SPLITTER_SIMETRIS[nodeData.splitterRasio || '1:8']?.loss || 10.5} dB
                            </span>
                        </div>
                    </div>
                )}

                {/* Splitter Settings */}
                {nodeType === 'splitter' && (
                    <>
                        <div>
                            <label className="block text-xs text-slate-400 mb-1">
                                Tipe Splitter
                            </label>
                            <select
                                value={nodeData.splitterType || 'simetris'}
                                onChange={(e) => {
                                    const newType = e.target.value;
                                    if (newType === 'simetris') {
                                        onUpdateNode(selectedNode.id, {
                                            splitterType: newType,
                                            rasio: '1:4',
                                            loss: 7.4
                                        });
                                    } else {
                                        onUpdateNode(selectedNode.id, {
                                            splitterType: newType,
                                            rasio: '20/80',
                                            portSelected: 'besar',
                                            lossKecil: 7.19,
                                            lossBesar: 1.17
                                        });
                                    }
                                }}
                                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                            >
                                <option value="simetris">PLC (Simetris)</option>
                                <option value="asimetris">FBT (Asimetris)</option>
                            </select>
                        </div>

                        {nodeData.splitterType === 'simetris' || !nodeData.splitterType ? (
                            <div>
                                <label className="block text-xs text-slate-400 mb-1">
                                    Rasio Splitter
                                </label>
                                <select
                                    value={nodeData.rasio || '1:4'}
                                    onChange={(e) => {
                                        const rasio = e.target.value;
                                        const loss = SPLITTER_SIMETRIS[rasio]?.loss || 7.4;
                                        onUpdateNode(selectedNode.id, { rasio, loss });
                                    }}
                                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                                >
                                    {Object.entries(SPLITTER_SIMETRIS).map(([key, val]) => (
                                        <option key={key} value={key}>
                                            {key} ({val.loss} dB, {val.ports} port)
                                        </option>
                                    ))}
                                </select>
                                <div className="mt-2 p-2 bg-orange-500/10 rounded-lg border border-orange-500/20">
                                    <span className="text-xs text-slate-400">Insertion Loss: </span>
                                    <span className="font-bold text-orange-400">{nodeData.loss || 7.4} dB</span>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <label className="block text-xs text-slate-400 mb-1">
                                        Rasio Splitter
                                    </label>
                                    <select
                                        value={nodeData.rasio || '20/80'}
                                        onChange={(e) => {
                                            const rasio = e.target.value;
                                            const data = SPLITTER_ASIMETRIS[rasio];
                                            onUpdateNode(selectedNode.id, {
                                                rasio,
                                                lossKecil: data?.portKecil?.loss || 7.19,
                                                lossBesar: data?.portBesar?.loss || 1.17
                                            });
                                        }}
                                        className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 text-sm focus:border-indigo-500"
                                    >
                                        {Object.entries(SPLITTER_ASIMETRIS).map(([key, val]) => (
                                            <option key={key} value={key}>
                                                {key} ({val.portKecil.loss}/{val.portBesar.loss} dB)
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="p-2 bg-rose-500/10 rounded-lg border border-rose-500/20 space-y-1">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-400">Port Kecil:</span>
                                        <span className="text-rose-400 font-bold">{nodeData.lossKecil || 7.19} dB</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-400">Port Besar:</span>
                                        <span className="text-rose-400 font-bold">{nodeData.lossBesar || 1.17} dB</span>
                                    </div>
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default PropertiesPanel;
