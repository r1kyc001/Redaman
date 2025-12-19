import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Box } from 'lucide-react';

function OdcNode({ data, selected }) {
    return (
        <div className={`
      relative px-4 py-3 rounded-xl min-w-[140px]
      bg-gradient-to-br from-blue-500/20 to-cyan-600/20
      border-2 ${selected ? 'border-blue-400 glow-primary' : 'border-blue-500/50'}
      backdrop-blur-sm transition-all duration-200
    `}>
            {/* Input Handle */}
            <Handle
                type="target"
                position={Position.Left}
                className="!w-4 !h-4 !bg-blue-500 !border-2 !border-blue-300 hover:!bg-blue-400 transition-colors"
                style={{ left: -8 }}
            />

            {/* Header */}
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <Box className="w-4 h-4 text-white" />
                </div>
                <div>
                    <div className="font-semibold text-slate-200 text-sm">
                        {data.label || 'ODC'}
                    </div>
                    <div className="text-xs text-blue-400">Distribution Cabinet</div>
                </div>
            </div>

            {/* Output Handle */}
            <Handle
                type="source"
                position={Position.Right}
                className="!w-4 !h-4 !bg-blue-500 !border-2 !border-blue-300 hover:!bg-blue-400 transition-colors"
                style={{ right: -8 }}
            />
        </div>
    );
}

export default memo(OdcNode);
