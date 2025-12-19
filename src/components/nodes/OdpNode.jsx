import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Router } from 'lucide-react';
import { SPLITTER_SIMETRIS } from '../../data/splitterData';

function OdpNode({ data, selected }) {
    const splitterRasio = data.splitterRasio || '1:8';
    const splitterData = SPLITTER_SIMETRIS[splitterRasio] || SPLITTER_SIMETRIS['1:8'];
    const splitterLoss = splitterData.loss;
    const outputPorts = splitterData.ports;

    // Input power from upstream calculation
    const inputPower = data.inputPower;

    // Calculate output power after splitter
    const outputPower = inputPower !== undefined ? inputPower - splitterLoss : null;

    // Determine status color based on output power
    let statusColor = 'text-slate-400';
    let statusText = 'Menunggu...';
    let glowClass = '';

    if (outputPower !== null) {
        if (outputPower >= -28 && outputPower <= -8) {
            statusColor = 'text-green-400';
            statusText = 'OK';
            glowClass = selected ? 'glow-success' : '';
        } else if (outputPower < -28) {
            statusColor = 'text-red-400';
            statusText = 'Lemah!';
            glowClass = selected ? 'glow-danger' : '';
        } else {
            statusColor = 'text-yellow-400';
            statusText = 'Kuat!';
            glowClass = selected ? 'glow-warning' : '';
        }
    }

    return (
        <div className={`
      relative px-4 py-3 rounded-xl min-w-[180px]
      bg-gradient-to-br from-purple-500/20 to-violet-600/20
      border-2 ${selected ? 'border-purple-400' : 'border-purple-500/50'} ${glowClass}
      backdrop-blur-sm transition-all duration-200
    `}>
            {/* Input Handle */}
            <Handle
                type="target"
                position={Position.Left}
                className="!w-4 !h-4 !bg-purple-500 !border-2 !border-purple-300 hover:!bg-purple-400 transition-colors"
                style={{ left: -8, top: '50%' }}
            />

            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center shadow-lg">
                    <Router className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                    <div className="font-semibold text-slate-200 text-sm">
                        {data.label || 'ODP'}
                    </div>
                    <div className="text-xs text-purple-400">
                        Splitter {splitterRasio} ({outputPorts} port)
                    </div>
                </div>
            </div>

            {/* Power Info */}
            <div className="bg-black/30 rounded-lg p-2 space-y-1">
                {/* Input */}
                <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Masuk:</span>
                    <span className="font-bold text-blue-400">
                        {inputPower !== undefined ? `${inputPower.toFixed(2)} dBm` : '--'}
                    </span>
                </div>

                {/* Splitter Loss */}
                <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Loss:</span>
                    <span className="font-bold text-orange-400">-{splitterLoss} dB</span>
                </div>

                {/* Output - Prominent */}
                <div className="flex justify-between items-center pt-1 border-t border-slate-700/50">
                    <span className="text-slate-400 text-xs">Keluar:</span>
                    <span className={`font-bold text-lg ${statusColor}`}>
                        {outputPower !== null ? `${outputPower.toFixed(2)} dBm` : '--'}
                    </span>
                </div>
            </div>

            {/* Status Badge */}
            {outputPower !== null && (
                <div className="mt-2 text-center">
                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium
            ${outputPower >= -28 && outputPower <= -8
                            ? 'bg-green-500/20 text-green-400'
                            : outputPower < -28
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                        {outputPower >= -28 && outputPower <= -8
                            ? `✓ ${statusText} (margin ${(outputPower + 28).toFixed(1)} dB)`
                            : outputPower < -28
                                ? `✗ ${statusText} (kurang ${(-28 - outputPower).toFixed(1)} dB)`
                                : `⚠ ${statusText}`
                        }
                    </div>
                </div>
            )}

            {/* No output handles - ODP is endpoint for customers */}
        </div>
    );
}

export default memo(OdpNode);
