import { memo } from 'react';
import { BaseEdge, EdgeLabelRenderer, getStraightPath } from '@xyflow/react';

function FiberEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    data,
    selected,
}) {
    const [edgePath, labelX, labelY] = getStraightPath({
        sourceX,
        sourceY,
        targetX,
        targetY,
    });

    const panjangMeter = data?.panjangMeter || 100;
    const lossPerKm = data?.lossPerKm || 0.35;
    const totalLoss = (panjangMeter / 1000) * lossPerKm;

    return (
        <>
            <BaseEdge
                id={id}
                path={edgePath}
                style={{
                    stroke: selected ? '#818cf8' : '#6366f1',
                    strokeWidth: selected ? 4 : 3,
                    filter: selected ? 'drop-shadow(0 0 6px rgba(99, 102, 241, 0.6))' : 'none',
                }}
            />
            <EdgeLabelRenderer>
                <div
                    style={{
                        position: 'absolute',
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                        pointerEvents: 'all',
                    }}
                    className={`
            px-2 py-1 rounded-lg text-xs font-medium
            ${selected
                            ? 'bg-indigo-600 text-white shadow-lg'
                            : 'bg-slate-800/90 text-slate-300 border border-slate-700'}
            backdrop-blur-sm cursor-pointer
            hover:bg-indigo-500 hover:text-white transition-colors
          `}
                >
                    <div className="flex flex-col items-center gap-0.5">
                        <span>{panjangMeter}m</span>
                        <span className="text-orange-400 text-[10px]">
                            -{totalLoss.toFixed(2)} dB
                        </span>
                    </div>
                </div>
            </EdgeLabelRenderer>
        </>
    );
}

export default memo(FiberEdge);
