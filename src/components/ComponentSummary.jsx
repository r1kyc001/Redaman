import { Package, Split, Router, Box, Radio } from 'lucide-react';
import { useMemo } from 'react';
import { SPLITTER_SIMETRIS, SPLITTER_ASIMETRIS } from '../data/splitterData';

function ComponentSummary({ nodes }) {
    // Calculate component counts
    const summary = useMemo(() => {
        const counts = {
            olt: { total: 0, items: [] },
            odc: { total: 0, items: [] },
            splitterPLC: { total: 0, items: {} },
            splitterFBT: { total: 0, items: {} },
            odp: { total: 0, items: {} },
        };

        nodes.forEach(node => {
            switch (node.type) {
                case 'olt':
                    counts.olt.total++;
                    break;
                case 'odc':
                    counts.odc.total++;
                    break;
                case 'splitter': {
                    const data = node.data || {};
                    const isSimetris = data.splitterType === 'simetris' || !data.splitterType;
                    const rasio = data.rasio || (isSimetris ? '1:4' : '20/80');

                    if (isSimetris) {
                        counts.splitterPLC.total++;
                        counts.splitterPLC.items[rasio] = (counts.splitterPLC.items[rasio] || 0) + 1;
                    } else {
                        counts.splitterFBT.total++;
                        counts.splitterFBT.items[rasio] = (counts.splitterFBT.items[rasio] || 0) + 1;
                    }
                    break;
                }
                case 'odp': {
                    const rasio = node.data?.splitterRasio || '1:8';
                    counts.odp.total++;
                    counts.odp.items[rasio] = (counts.odp.items[rasio] || 0) + 1;
                    break;
                }
            }
        });

        return counts;
    }, [nodes]);

    const totalComponents =
        summary.olt.total +
        summary.odc.total +
        summary.splitterPLC.total +
        summary.splitterFBT.total +
        summary.odp.total;

    if (totalComponents === 0) {
        return null;
    }

    return (
        <div className="p-4 border-t border-indigo-500/20">
            <h3 className="font-semibold text-slate-200 flex items-center gap-2 mb-3">
                <Package className="w-4 h-4 text-indigo-400" />
                Daftar Belanja
            </h3>

            <div className="space-y-2 text-xs">
                {/* OLT */}
                {summary.olt.total > 0 && (
                    <div className="flex items-center justify-between p-2 bg-green-500/10 rounded-lg border border-green-500/20">
                        <div className="flex items-center gap-2">
                            <Radio className="w-3 h-3 text-green-400" />
                            <span className="text-slate-300">OLT</span>
                        </div>
                        <span className="font-bold text-green-400">{summary.olt.total} unit</span>
                    </div>
                )}

                {/* ODC */}
                {summary.odc.total > 0 && (
                    <div className="flex items-center justify-between p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <div className="flex items-center gap-2">
                            <Box className="w-3 h-3 text-blue-400" />
                            <span className="text-slate-300">ODC</span>
                        </div>
                        <span className="font-bold text-blue-400">{summary.odc.total} unit</span>
                    </div>
                )}

                {/* Splitter PLC */}
                {summary.splitterPLC.total > 0 && (
                    <div className="p-2 bg-orange-500/10 rounded-lg border border-orange-500/20">
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                                <Split className="w-3 h-3 text-orange-400" />
                                <span className="text-slate-300">Splitter PLC</span>
                            </div>
                            <span className="font-bold text-orange-400">{summary.splitterPLC.total} unit</span>
                        </div>
                        <div className="pl-5 space-y-0.5">
                            {Object.entries(summary.splitterPLC.items).map(([rasio, count]) => (
                                <div key={rasio} className="flex justify-between text-slate-400">
                                    <span>• Rasio {rasio}</span>
                                    <span>{count} buah</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Splitter FBT */}
                {summary.splitterFBT.total > 0 && (
                    <div className="p-2 bg-rose-500/10 rounded-lg border border-rose-500/20">
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                                <Split className="w-3 h-3 text-rose-400" />
                                <span className="text-slate-300">Splitter FBT</span>
                            </div>
                            <span className="font-bold text-rose-400">{summary.splitterFBT.total} unit</span>
                        </div>
                        <div className="pl-5 space-y-0.5">
                            {Object.entries(summary.splitterFBT.items).map(([rasio, count]) => (
                                <div key={rasio} className="flex justify-between text-slate-400">
                                    <span>• Rasio {rasio}</span>
                                    <span>{count} buah</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ODP */}
                {summary.odp.total > 0 && (
                    <div className="p-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
                        <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                                <Router className="w-3 h-3 text-purple-400" />
                                <span className="text-slate-300">ODP</span>
                            </div>
                            <span className="font-bold text-purple-400">{summary.odp.total} unit</span>
                        </div>
                        <div className="pl-5 space-y-0.5">
                            {Object.entries(summary.odp.items).map(([rasio, count]) => (
                                <div key={rasio} className="flex justify-between text-slate-400">
                                    <span>• Splitter {rasio}</span>
                                    <span>{count} buah</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Total */}
                <div className="flex items-center justify-between p-2 bg-slate-700/50 rounded-lg mt-3">
                    <span className="text-slate-300 font-medium">Total Komponen</span>
                    <span className="font-bold text-indigo-400">{totalComponents} unit</span>
                </div>
            </div>
        </div>
    );
}

export default ComponentSummary;
