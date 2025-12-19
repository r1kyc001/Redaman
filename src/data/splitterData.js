/**
 * Data Splitter Optik - Standar Loss untuk Jaringan FTTH
 * Berisi data splitter simetris (PLC) dan asimetris (FBT)
 */

// Splitter Simetris (PLC - Planar Lightwave Circuit)
// Loss merata di semua port output
export const SPLITTER_SIMETRIS = {
    '1:2': { rasio: '1:2', loss: 3.7, ports: 2 },
    '1:4': { rasio: '1:4', loss: 7.4, ports: 4 },
    '1:8': { rasio: '1:8', loss: 10.5, ports: 8 },
    '1:16': { rasio: '1:16', loss: 13.5, ports: 16 },
    '1:32': { rasio: '1:32', loss: 17.5, ports: 32 },
    '1:64': { rasio: '1:64', loss: 21.0, ports: 64 },
};

// Splitter Asimetris (FBT - Fused Biconical Taper)
// Loss berbeda antara port rasio kecil dan rasio besar
export const SPLITTER_ASIMETRIS = {
    '1/99': { rasio: '1/99', portKecil: { persen: 1, loss: 20.20 }, portBesar: { persen: 99, loss: 0.24 } },
    '2/98': { rasio: '2/98', portKecil: { persen: 2, loss: 17.19 }, portBesar: { persen: 98, loss: 0.29 } },
    '3/97': { rasio: '3/97', portKecil: { persen: 3, loss: 15.43 }, portBesar: { persen: 97, loss: 0.33 } },
    '4/96': { rasio: '4/96', portKecil: { persen: 4, loss: 14.18 }, portBesar: { persen: 96, loss: 0.38 } },
    '5/95': { rasio: '5/95', portKecil: { persen: 5, loss: 13.21 }, portBesar: { persen: 95, loss: 0.42 } },
    '6/94': { rasio: '6/94', portKecil: { persen: 6, loss: 12.42 }, portBesar: { persen: 94, loss: 0.47 } },
    '7/93': { rasio: '7/93', portKecil: { persen: 7, loss: 11.75 }, portBesar: { persen: 93, loss: 0.52 } },
    '8/92': { rasio: '8/92', portKecil: { persen: 8, loss: 11.17 }, portBesar: { persen: 92, loss: 0.56 } },
    '10/90': { rasio: '10/90', portKecil: { persen: 10, loss: 10.20 }, portBesar: { persen: 90, loss: 0.66 } },
    '12/88': { rasio: '12/88', portKecil: { persen: 12, loss: 9.41 }, portBesar: { persen: 88, loss: 0.76 } },
    '18/82': { rasio: '18/82', portKecil: { persen: 18, loss: 7.65 }, portBesar: { persen: 82, loss: 1.06 } },
    '20/80': { rasio: '20/80', portKecil: { persen: 20, loss: 7.19 }, portBesar: { persen: 80, loss: 1.17 } },
    '22/78': { rasio: '22/78', portKecil: { persen: 22, loss: 6.78 }, portBesar: { persen: 78, loss: 1.28 } },
    '25/75': { rasio: '25/75', portKecil: { persen: 25, loss: 6.22 }, portBesar: { persen: 75, loss: 1.45 } },
    '28/72': { rasio: '28/72', portKecil: { persen: 28, loss: 5.73 }, portBesar: { persen: 72, loss: 1.63 } },
    '30/70': { rasio: '30/70', portKecil: { persen: 30, loss: 5.43 }, portBesar: { persen: 70, loss: 1.75 } },
    '35/65': { rasio: '35/65', portKecil: { persen: 35, loss: 4.76 }, portBesar: { persen: 65, loss: 2.07 } },
    '40/60': { rasio: '40/60', portKecil: { persen: 40, loss: 4.18 }, portBesar: { persen: 60, loss: 2.42 } },
    '45/55': { rasio: '45/55', portKecil: { persen: 45, loss: 3.67 }, portBesar: { persen: 55, loss: 2.80 } },
    '47/53': { rasio: '47/53', portKecil: { persen: 47, loss: 3.48 }, portBesar: { persen: 53, loss: 2.96 } },
    '48/52': { rasio: '48/52', portKecil: { persen: 48, loss: 3.39 }, portBesar: { persen: 52, loss: 3.04 } },
    '50/50': { rasio: '50/50', portKecil: { persen: 50, loss: 3.21 }, portBesar: { persen: 50, loss: 3.21 } },
};

// Standar Loss Kabel Fiber Optik (per km)
export const FIBER_LOSS = {
    'G.652': {
        nama: 'Single Mode (G.652)',
        loss1310nm: 0.35, // dB/km pada 1310nm
        loss1490nm: 0.25, // dB/km pada 1490nm
        loss1550nm: 0.22, // dB/km pada 1550nm
        defaultLoss: 0.35 // Kita pakai worst case
    }
};

// Loss Konektor dan Splice
export const INSERTION_LOSS = {
    'connector': { nama: 'Konektor (SC/APC)', loss: 0.3 },
    'splice_fusion': { nama: 'Splice Fusion', loss: 0.1 },
    'splice_mechanical': { nama: 'Splice Mekanik', loss: 0.5 },
};

// Tipe Komponen untuk Node
export const KOMPONEN_TYPES = {
    OLT: 'olt',
    ODC: 'odc',
    ODP: 'odp',
    SPLITTER_PLC: 'splitter_plc',
    SPLITTER_FBT: 'splitter_fbt',
    CONNECTOR: 'connector',
    SPLICE: 'splice',
    ONT: 'ont',
};

// Default Power SFP OLT
export const DEFAULT_OLT_POWER = 5; // dBm (range typical: 3-7 dBm)

// Sensitivitas ONT (minimum daya yang bisa diterima)
export const ONT_SENSITIVITY = {
    min: -28, // dBm (batas minimum)
    max: -8,  // dBm (batas maksimum, terlalu kuat bisa merusak)
};

/**
 * Mendapatkan semua opsi splitter untuk dropdown
 */
export function getAllSplitterOptions() {
    const options = [];

    // Tambah splitter simetris
    Object.keys(SPLITTER_SIMETRIS).forEach(key => {
        options.push({
            value: key,
            label: `PLC ${key} (${SPLITTER_SIMETRIS[key].loss} dB)`,
            type: 'simetris',
            ...SPLITTER_SIMETRIS[key]
        });
    });

    // Tambah splitter asimetris
    Object.keys(SPLITTER_ASIMETRIS).forEach(key => {
        const s = SPLITTER_ASIMETRIS[key];
        options.push({
            value: key,
            label: `FBT ${key} (${s.portKecil.loss}/${s.portBesar.loss} dB)`,
            type: 'asimetris',
            ...s
        });
    });

    return options;
}
