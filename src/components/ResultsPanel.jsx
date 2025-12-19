import { BarChart3, AlertTriangle, CheckCircle, XCircle, Wifi } from 'lucide-react';

function ResultsPanel({ lossResults }) {
    const { hasOlt, odpResults, totalNodes, totalEdges } = lossResults;

    if (!hasOlt) {
        return (
            <div className="flex-1 p-4 overflow-y-auto">
                <h3 className="font-semibold text-slate-200 flex items-center gap-2 mb-4">
                    <BarChart3 className="w-4 h-4 text-indigo-400" />
                    Hasil Perhitungan
                </h3>

                <div className="text-center py-8">
                    <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mx-auto mb-4">
                        <BarChart3 className="w-8 h-8 text-slate-600" />
                    </div>
                    <p className="text-slate-500 text-sm">
                        Tambahkan OLT untuk memulai perhitungan
                    </p>
                </div>
            </div>
        );
    }

    const connectedOdp = odpResults.filter(r => r.isConnected);

    return (
        <div className="flex-1 p-4 overflow-y-auto">
            <h3 className="font-semibold text-slate-200 flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-indigo-400" />
                Hasil Perhitungan
            </h3>

            {/* Summary */}
            <div className="glass p-4 rounded-xl mb-4">
                <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                        <div className="text-xl font-bold text-indigo-400">{totalNodes}</div>
                        <div className="text-[10px] text-slate-500">Node</div>
                    </div>
                    <div>
                        <div className="text-xl font-bold text-cyan-400">{totalEdges}</div>
                        <div className="text-[10px] text-slate-500">Kabel</div>
                    </div>
                    <div>
                        <div className="text-xl font-bold text-purple-400">{connectedOdp.length}</div>
                        <div className="text-[10px] text-slate-500">ODP</div>
                    </div>
                </div>
            </div>

            {/* ODP Results */}
            {connectedOdp.length === 0 ? (
                <div className="text-center py-6">
                    <Wifi className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                    <p className="text-slate-500 text-sm">
                        Hubungkan ODP dari OLT untuk melihat hasil
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">
                        Daya Output ODP
                    </div>
                    {connectedOdp.map((odp, index) => {
                        const outputPower = odp.outputPower;
                        const isGood = outputPower >= -28 && outputPower <= -8;
                        const isTooWeak = outputPower < -28;
                        const isTooStrong = outputPower > -8;

                        let statusColor = 'text-green-400';
                        let statusBg = 'bg-green-500/10 border-green-500/20';
                        let StatusIcon = CheckCircle;
                        let statusText = 'OK';

                        if (isTooWeak) {
                            statusColor = 'text-red-400';
                            statusBg = 'bg-red-500/10 border-red-500/20';
                            StatusIcon = XCircle;
                            statusText = 'Lemah';
                        } else if (isTooStrong) {
                            statusColor = 'text-yellow-400';
                            statusBg = 'bg-yellow-500/10 border-yellow-500/20';
                            StatusIcon = AlertTriangle;
                            statusText = 'Kuat';
                        }

                        return (
                            <div
                                key={odp.nodeId}
                                className={`p-3 rounded-xl border ${statusBg}`}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-slate-200 text-sm">
                                        {odp.label}
                                    </span>
                                    <div className={`flex items-center gap-1 ${statusColor}`}>
                                        <StatusIcon className="w-3 h-3" />
                                        <span className="text-xs font-medium">{statusText}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-2 mb-2">
                                    <div className="bg-slate-800/30 p-2 rounded-lg">
                                        <div className="text-[10px] text-slate-500">Output</div>
                                        <div className={`text-lg font-bold ${statusColor}`}>
                                            {outputPower.toFixed(1)} dBm
                                        </div>
                                    </div>
                                    <div className="bg-slate-800/30 p-2 rounded-lg">
                                        <div className="text-[10px] text-slate-500">Total Loss</div>
                                        <div className="text-lg font-bold text-orange-400">
                                            {odp.totalLoss.toFixed(1)} dB
                                        </div>
                                    </div>
                                </div>

                                <div className="text-[10px] text-slate-500 flex justify-between">
                                    <span>Splitter: {odp.splitterRasio}</span>
                                    <span>Margin: <span className={isGood ? 'text-green-400' : statusColor}>
                                        {(outputPower - (-28)).toFixed(1)} dB
                                    </span></span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Legend */}
            <div className="mt-4 p-3 glass rounded-xl">
                <h4 className="text-[10px] font-medium text-slate-400 mb-2">Keterangan:</h4>
                <ul className="text-[10px] text-slate-500 space-y-1">
                    <li className="flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-green-400" />
                        <span>OK: -28 ≤ daya ≤ -8 dBm</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <XCircle className="w-3 h-3 text-red-400" />
                        <span>Lemah: daya &lt; -28 dBm</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3 text-yellow-400" />
                        <span>Kuat: daya &gt; -8 dBm</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default ResultsPanel;
