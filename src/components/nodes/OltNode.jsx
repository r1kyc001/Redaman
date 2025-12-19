import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Radio } from 'lucide-react';

function OltNode({ data, selected }) {
    return (
        <div className={`
      relative px-4 py-3 rounded-xl min-w-[140px]
      bg-gradient-to-br from-green-500/20 to-emerald-600/20
      border-2 ${selected ? 'border-green-400 glow-success' : 'border-green-500/50'}
      backdrop-blur-sm transition-all duration-200
    `}>
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                    <Radio className="w-4 h-4 text-white" />
                </div>
                <div>
                    <div className="font-semibold text-slate-200 text-sm">
                        {data.label || 'OLT'}
                    </div>
                    <div className="text-xs text-green-400">Sumber</div>
                </div>
            </div>

            {/* Power Display */}
            <div className="bg-black/30 rounded-lg px-3 py-2 text-center">
                <div className="text-xs text-slate-400">Daya Transmit</div>
                <div className="text-xl font-bold text-green-400 animate-pulse-glow rounded">
                    {data.power || 5} dBm
                </div>
            </div>

            {/* Output Handle */}
            <Handle
                type="source"
                position={Position.Right}
                className="!w-4 !h-4 !bg-green-500 !border-2 !border-green-300 hover:!bg-green-400 transition-colors"
                style={{ right: -8 }}
            />
        </div>
    );
}

export default memo(OltNode);
