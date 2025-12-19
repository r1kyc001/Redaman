import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Wifi } from 'lucide-react';

function OntNode({ data, selected }) {
    // Calculate signal status based on received power (will be set by parent)
    const receivedPower = data.receivedPower;
    const sensitivity = data.sensitivity || -28;

    let statusColor = 'text-slate-400';
    let statusText = 'Menunggu koneksi...';
    let bgGradient = 'from-teal-500/20 to-cyan-600/20';
    let borderClass = selected ? 'border-teal-400' : 'border-teal-500/50';

    if (receivedPower !== undefined) {
        if (receivedPower >= sensitivity && receivedPower <= -8) {
            statusColor = 'text-green-400';
            statusText = 'Sinyal OK';
            bgGradient = 'from-green-500/20 to-emerald-600/20';
            borderClass = selected ? 'border-green-400 glow-success' : 'border-green-500/50';
        } else if (receivedPower < sensitivity) {
            statusColor = 'text-red-400';
            statusText = 'Sinyal Lemah!';
            bgGradient = 'from-red-500/20 to-rose-600/20';
            borderClass = selected ? 'border-red-400 glow-danger' : 'border-red-500/50';
        } else {
            statusColor = 'text-yellow-400';
            statusText = 'Sinyal Terlalu Kuat!';
            bgGradient = 'from-yellow-500/20 to-amber-600/20';
            borderClass = selected ? 'border-yellow-400 glow-warning' : 'border-yellow-500/50';
        }
    }

    return (
        <div className={`
      relative px-4 py-3 rounded-xl min-w-[160px]
      bg-gradient-to-br ${bgGradient}
      border-2 ${borderClass}
      backdrop-blur-sm transition-all duration-200
    `}>
            {/* Input Handle */}
            <Handle
                type="target"
                position={Position.Left}
                className="!w-4 !h-4 !bg-teal-500 !border-2 !border-teal-300 hover:!bg-teal-400 transition-colors"
                style={{ left: -8 }}
            />

            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <Wifi className="w-4 h-4 text-white" />
                </div>
                <div>
                    <div className="font-semibold text-slate-200 text-sm">
                        {data.label || 'ONT'}
                    </div>
                    <div className={`text-xs ${statusColor}`}>{statusText}</div>
                </div>
            </div>

            {/* Power Display */}
            <div className="bg-black/30 rounded-lg px-3 py-2">
                <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-slate-500">Daya Terima:</span>
                    <span className={`text-sm font-bold ${statusColor}`}>
                        {receivedPower !== undefined ? `${receivedPower.toFixed(2)} dBm` : '-- dBm'}
                    </span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">Sensitivitas:</span>
                    <span className="text-xs text-slate-400">{sensitivity} dBm</span>
                </div>
            </div>
        </div>
    );
}

export default memo(OntNode);
