import {
    Radio,
    Box,
    Router,
    Split,
    Zap
} from 'lucide-react';

const componentGroups = [
    {
        title: 'Sumber',
        items: [
            {
                type: 'olt',
                label: 'OLT',
                icon: Radio,
                color: 'from-green-500 to-emerald-600',
                description: 'Optical Line Terminal',
                data: { power: 5 }
            },
        ]
    },
    {
        title: 'Distribution',
        items: [
            {
                type: 'odc',
                label: 'ODC',
                icon: Box,
                color: 'from-blue-500 to-cyan-600',
                description: 'Optical Distribution Cabinet',
                data: {}
            },
        ]
    },
    {
        title: 'Splitter',
        items: [
            {
                type: 'splitter',
                label: 'Splitter PLC',
                icon: Split,
                color: 'from-orange-500 to-amber-600',
                description: 'Splitter Simetris',
                data: {
                    splitterType: 'simetris',
                    rasio: '1:4',
                    loss: 7.4
                }
            },
            {
                type: 'splitter',
                label: 'Splitter FBT',
                icon: Split,
                color: 'from-rose-500 to-pink-600',
                description: 'Splitter Asimetris',
                data: {
                    splitterType: 'asimetris',
                    rasio: '20/80',
                    portSelected: 'besar',
                    lossKecil: 7.19,
                    lossBesar: 1.17
                }
            },
        ]
    },
    {
        title: 'Endpoint',
        items: [
            {
                type: 'odp',
                label: 'ODP',
                icon: Router,
                color: 'from-purple-500 to-violet-600',
                description: 'Optical Distribution Point',
                data: { splitterRasio: '1:8' }
            },
        ]
    },
];

function Sidebar({ onAddNode }) {
    return (
        <div className="w-64 glass-dark border-r border-indigo-500/20 overflow-y-auto">
            <div className="p-4">
                <h2 className="text-lg font-semibold text-slate-200 mb-1 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-indigo-400" />
                    Komponen
                </h2>
                <p className="text-xs text-slate-500 mb-4">
                    Klik untuk menambah ke canvas
                </p>

                {componentGroups.map((group) => (
                    <div key={group.title} className="mb-6">
                        <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                            {group.title}
                        </h3>
                        <div className="space-y-2">
                            {group.items.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <button
                                        key={`${item.type}-${index}`}
                                        onClick={() => onAddNode(item.type, item.label, item.data)}
                                        className="w-full component-card glass p-3 rounded-xl text-left group hover:border-indigo-500/50 transition-all"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                                <Icon className="w-5 h-5 text-white" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-medium text-slate-200 text-sm">
                                                    {item.label}
                                                </div>
                                                <div className="text-xs text-slate-500 truncate">
                                                    {item.description}
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}

                {/* Legend */}
                <div className="mt-8 p-4 glass rounded-xl">
                    <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
                        Alur Jaringan
                    </h3>
                    <div className="text-xs text-slate-500 space-y-1">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                            <span>OLT (Sumber)</span>
                        </div>
                        <div className="flex items-center gap-2 pl-3">
                            <span className="text-slate-600">↓</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <span>ODC (Opsional)</span>
                        </div>
                        <div className="flex items-center gap-2 pl-3">
                            <span className="text-slate-600">↓</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                            <span>Splitter</span>
                        </div>
                        <div className="flex items-center gap-2 pl-3">
                            <span className="text-slate-600">↓</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                            <span>ODP → Pelanggan</span>
                        </div>
                    </div>
                </div>

                {/* Tips */}
                <div className="mt-4 p-4 glass rounded-xl">
                    <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
                        Tips
                    </h3>
                    <ul className="text-xs text-slate-500 space-y-2">
                        <li className="flex items-start gap-2">
                            <span className="text-indigo-400">•</span>
                            <span>Drag untuk memindahkan</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-indigo-400">•</span>
                            <span>Klik titik & drag untuk koneksi</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-indigo-400">•</span>
                            <span>Klik node/kabel untuk edit</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
