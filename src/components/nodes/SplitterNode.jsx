import { memo, useMemo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Split } from 'lucide-react';

function SplitterNode({ data, selected }) {
    const isSimetris = data.splitterType === 'simetris' || !data.splitterType;
    const colorFrom = isSimetris ? 'from-orange-500' : 'from-rose-500';
    const colorTo = isSimetris ? 'to-amber-600' : 'to-pink-600';
    const borderColor = isSimetris
        ? (selected ? 'border-orange-400 glow-warning' : 'border-orange-500/50')
        : (selected ? 'border-rose-400' : 'border-rose-500/50');
    const textColor = isSimetris ? 'text-orange-400' : 'text-rose-400';

    // Get number of output ports based on ratio
    const outputPorts = useMemo(() => {
        if (isSimetris) {
            const rasio = data.rasio || '1:4';
            const match = rasio.match(/1:(\d+)/);
            return match ? parseInt(match[1]) : 4;
        } else {
            return 2; // Asimetris always has 2 outputs
        }
    }, [isSimetris, data.rasio]);

    // Calculate loss per output
    const getLossPerPort = (portIndex) => {
        if (isSimetris) {
            return data.loss || 7.4;
        } else {
            // Port 0 = kecil, Port 1 = besar
            return portIndex === 0 ? (data.lossKecil || 7.19) : (data.lossBesar || 1.17);
        }
    };

    // Calculate output power (if input power is known)
    const inputPower = data.inputPower; // Will be set by parent calculation
    const getOutputPower = (portIndex) => {
        if (inputPower === undefined) return null;
        return inputPower - getLossPerPort(portIndex);
    };

    // Generate handle positions - distribute evenly on right side
    const handlePositions = useMemo(() => {
        const positions = [];
        const maxHandles = Math.min(outputPorts, 8); // Limit visual handles to 8

        for (let i = 0; i < maxHandles; i++) {
            // Distribute from 15% to 85% of height
            const percentage = 15 + (70 * i / (maxHandles - 1 || 1));
            positions.push(percentage);
        }
        return positions;
    }, [outputPorts]);

    return (
        <div className={`
      relative px-4 py-3 rounded-xl min-w-[200px]
      bg-gradient-to-br ${colorFrom}/20 ${colorTo}/20
      border-2 ${borderColor}
      backdrop-blur-sm transition-all duration-200
    `}>
            {/* Input Handle */}
            <Handle
                type="target"
                position={Position.Left}
                className={`!w-4 !h-4 ${isSimetris ? '!bg-orange-500 !border-orange-300' : '!bg-rose-500 !border-rose-300'} !border-2 hover:opacity-80 transition-colors`}
                style={{ left: -8, top: '50%' }}
            />

            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${colorFrom} ${colorTo} flex items-center justify-center shadow-lg`}>
                    <Split className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                    <div className="font-semibold text-slate-200 text-sm">
                        {data.label || 'Splitter'}
                    </div>
                    <div className={`text-xs ${textColor}`}>
                        {isSimetris ? `PLC ${data.rasio || '1:4'}` : `FBT ${data.rasio || '20/80'}`}
                    </div>
                </div>
                {inputPower !== undefined && (
                    <div className="text-right">
                        <div className="text-[10px] text-slate-500">Input</div>
                        <div className="text-sm font-bold text-green-400">{inputPower.toFixed(1)}</div>
                    </div>
                )}
            </div>

            {/* Output Ports with Power Display */}
            <div className="space-y-1 bg-black/30 rounded-lg p-2">
                <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">
                    Output ({outputPorts} port)
                </div>
                {handlePositions.map((pos, idx) => {
                    const loss = getLossPerPort(idx);
                    const outputPower = getOutputPower(idx);
                    const portLabel = !isSimetris ? (idx === 0 ? 'Kecil' : 'Besar') : `Port ${idx + 1}`;

                    return (
                        <div key={idx} className="flex items-center justify-between text-xs py-0.5">
                            <span className="text-slate-400">
                                {portLabel}
                            </span>
                            <div className="flex items-center gap-2">
                                <span className="text-orange-400">-{loss.toFixed(1)} dB</span>
                                {outputPower !== null && (
                                    <span className={`font-bold ${outputPower >= -28 ? 'text-green-400' : 'text-red-400'}`}>
                                        → {outputPower.toFixed(1)} dBm
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
                {outputPorts > 8 && (
                    <div className="text-[10px] text-slate-500 text-center pt-1">
                        ... dan {outputPorts - 8} port lainnya
                    </div>
                )}
            </div>

            {/* Multiple Output Handles */}
            {handlePositions.map((pos, idx) => (
                <Handle
                    key={`output-${idx}`}
                    type="source"
                    position={Position.Right}
                    id={`output-${idx}`}
                    className={`!w-3 !h-3 ${isSimetris ? '!bg-orange-500 !border-orange-300' : '!bg-rose-500 !border-rose-300'} !border-2 hover:opacity-80 transition-colors`}
                    style={{ right: -6, top: `${pos}%` }}
                />
            ))}
        </div>
    );
}

export default memo(SplitterNode);
