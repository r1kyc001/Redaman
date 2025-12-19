/**
 * Loss Calculator Utility v2
 * Menghitung total redaman dan meng-update inputPower di setiap node
 */

import { DEFAULT_OLT_POWER } from '../data/splitterData';
import { SPLITTER_SIMETRIS } from '../data/splitterData';

/**
 * Build adjacency list dari edges (source -> targets)
 */
function buildGraph(edges) {
    const graph = {};
    edges.forEach(edge => {
        if (!graph[edge.source]) graph[edge.source] = [];
        graph[edge.source].push({
            target: edge.target,
            edgeData: edge.data || {},
            sourceHandle: edge.sourceHandle,
            targetHandle: edge.targetHandle,
        });
    });
    return graph;
}

/**
 * Cari node OLT
 */
function findOltNode(nodes) {
    return nodes.find(n => n.type === 'olt');
}

/**
 * Cari semua node ODP (endpoint)
 */
function findOdpNodes(nodes) {
    return nodes.filter(n => n.type === 'odp');
}

/**
 * Hitung loss dari edge (kabel fiber)
 */
function getEdgeLoss(edgeData) {
    const panjangMeter = edgeData?.panjangMeter || 100;
    const lossPerKm = edgeData?.lossPerKm || 0.35;
    return (panjangMeter / 1000) * lossPerKm;
}

/**
 * Hitung loss dari splitter berdasarkan port yang digunakan
 */
function getSplitterLoss(node, sourceHandle) {
    const data = node.data || {};
    const isSimetris = data.splitterType === 'simetris' || !data.splitterType;

    if (isSimetris) {
        return data.loss || 7.4;
    } else {
        // Untuk asimetris, handle output-0 = kecil, output-1 = besar
        if (sourceHandle === 'output-0') {
            return data.lossKecil || 7.19;
        } else {
            return data.lossBesar || 1.17;
        }
    }
}

/**
 * Traverse dari OLT dan hitung power di setiap node
 * Returns: Map of nodeId -> inputPower
 */
function calculateNodePowers(nodes, edges, oltNode) {
    const graph = buildGraph(edges);
    const nodesMap = {};
    nodes.forEach(n => { nodesMap[n.id] = n; });

    const nodePowers = {};
    const oltPower = oltNode.data?.power || DEFAULT_OLT_POWER;
    nodePowers[oltNode.id] = { inputPower: oltPower, outputPower: oltPower };

    // BFS traversal
    const queue = [{ nodeId: oltNode.id, currentPower: oltPower }];
    const visited = new Set([oltNode.id]);

    while (queue.length > 0) {
        const { nodeId, currentPower } = queue.shift();
        const node = nodesMap[nodeId];
        const neighbors = graph[nodeId] || [];

        for (const { target, edgeData, sourceHandle } of neighbors) {
            if (visited.has(target)) continue;
            visited.add(target);

            const targetNode = nodesMap[target];
            if (!targetNode) continue;

            // Calculate cable loss
            const cableLoss = getEdgeLoss(edgeData);
            let powerAfterCable = currentPower - cableLoss;

            // Calculate splitter loss if coming from splitter node
            let splitterLoss = 0;
            if (node.type === 'splitter' && sourceHandle) {
                splitterLoss = getSplitterLoss(node, sourceHandle);
                powerAfterCable = currentPower - splitterLoss - cableLoss;
            }

            // Store input power for target node
            nodePowers[target] = {
                inputPower: powerAfterCable,
                cableLoss,
                splitterLoss,
            };

            // Calculate output power based on target node type
            let outputPower = powerAfterCable;

            if (targetNode.type === 'splitter') {
                // Splitter - output will have loss, but inputPower is before split
                nodePowers[target].outputPower = powerAfterCable;
            } else if (targetNode.type === 'odp') {
                // ODP has built-in splitter
                const odpSplitterRasio = targetNode.data?.splitterRasio || '1:8';
                const odpSplitterData = SPLITTER_SIMETRIS[odpSplitterRasio];
                const odpLoss = odpSplitterData?.loss || 10.5;
                outputPower = powerAfterCable - odpLoss;
                nodePowers[target].outputPower = outputPower;
                nodePowers[target].odpSplitterLoss = odpLoss;
            } else {
                // ODC or other passthrough
                outputPower = powerAfterCable;
                nodePowers[target].outputPower = outputPower;
            }

            // Add to queue for further traversal
            queue.push({ nodeId: target, currentPower: outputPower });
        }
    }

    return nodePowers;
}

/**
 * Main function: Hitung semua loss dalam topologi
 */
export function calculateTopologyLoss(nodes, edges) {
    const result = {
        hasOlt: false,
        oltPower: DEFAULT_OLT_POWER,
        nodePowers: {},
        odpResults: [],
        totalNodes: nodes.length,
        totalEdges: edges.length,
    };

    if (nodes.length === 0) return result;

    // Find OLT
    const oltNode = findOltNode(nodes);
    if (!oltNode) return result;

    result.hasOlt = true;
    result.oltPower = oltNode.data?.power || DEFAULT_OLT_POWER;

    // Calculate power at each node
    result.nodePowers = calculateNodePowers(nodes, edges, oltNode);

    // Get ODP results for display
    const odpNodes = findOdpNodes(nodes);
    result.odpResults = odpNodes.map(odp => {
        const powerData = result.nodePowers[odp.id];
        const inputPower = powerData?.inputPower;
        const outputPower = powerData?.outputPower;
        const odpSplitterLoss = powerData?.odpSplitterLoss || 0;

        // Calculate total loss from OLT
        const totalLoss = inputPower !== undefined
            ? result.oltPower - outputPower
            : 0;

        return {
            nodeId: odp.id,
            label: odp.data?.label || 'ODP',
            splitterRasio: odp.data?.splitterRasio || '1:8',
            inputPower: inputPower !== undefined ? inputPower : null,
            outputPower: outputPower !== undefined ? outputPower : null,
            odpSplitterLoss,
            totalLoss,
            isConnected: inputPower !== undefined,
        };
    });

    return result;
}
