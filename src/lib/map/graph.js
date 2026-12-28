// The vault as a graph: every md file a node, every wikilink an edge.
//
// The data is Quartz's own index of the published vault
// (/ewe-map/static/contentIndex.json, same origin), so the map is never older
// than the vault. The one node the vault does not hold is AGENTS.md, the file
// at the root of the ewe workspace that every agent session starts from; READS
// are the notes it names. Change them when that file does.

export const HARNESS = 'AGENTS.md';

const READS = [
	'00-Onboarding',
	'12-Reference/Quick-Answers',
	'09-Rules/Rules-of-the-House',
	'08-Decisions/Decision-Index',
	'11-How-We-Work/Troubleshooting-Knowledge',
	'12-Reference/Version-Ledger',
	'01-Overview/Roadmap-and-Status'
];

/** Quartz's index → nodes (with links both ways), edges, folders. */
export function build(index) {
	const byId = new Map();
	const add = (id, title, file) => {
		const cut = file.lastIndexOf('/');
		const node = { id, title, file, folder: cut < 0 ? '' : file.slice(0, cut), to: [], from: [], x: 0, y: 0 };
		byId.set(id, node);
	};
	add(HARNESS, HARNESS, HARNESS);
	for (const [slug, note] of Object.entries(index)) {
		// the vault site's landing page: a page of Quartz's, not a file of the vault
		if (slug !== 'index') add(slug, note.title || slug, note.filePath || `${slug}.md`);
	}

	const edges = [];
	const seen = new Set();
	const link = (a, b) => {
		if (!a || !b || a === b || a.to.includes(b)) return;
		a.to.push(b);
		b.from.push(a);
		const key = a.id < b.id ? `${a.id}\n${b.id}` : `${b.id}\n${a.id}`;
		if (!seen.has(key)) {
			seen.add(key);
			edges.push([a, b]);
		}
	};
	for (const id of READS) link(byId.get(HARNESS), byId.get(id));
	for (const [slug, note] of Object.entries(index)) {
		for (const target of note.links ?? []) link(byId.get(slug), byId.get(target));
	}

	const byTitle = (a, b) => a.title.localeCompare(b.title, 'en', { numeric: true });
	const nodes = [...byId.values()];
	for (const n of nodes) {
		n.near = new Set([...n.to, ...n.from]);
		n.to.sort(byTitle);
		n.from.sort(byTitle);
	}
	const folders = [...new Set(nodes.map((n) => n.folder))]
		.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
		.map((name) => ({ name, files: nodes.filter((n) => n.folder === name).sort(byTitle) }));
	return { nodes, edges, folders, byId };
}

// The layout is worked out once, before the first paint: files push each other
// apart, links pull, a folder keeps loosely together, the harness stays in the
// middle. No randomness, so the map looks the same on every visit.
const TICKS = 340;
const PUSH = 1500;
const LENGTH = 70;

export function layout({ nodes, edges, folders }) {
	const spread = 34 * Math.sqrt(nodes.length);
	folders.forEach((folder, i) => {
		const turn = (i / folders.length) * Math.PI * 2;
		folder.files.forEach((n, j) => {
			// a sunflower around the folder's own spot on the ring
			const r = 14 * Math.sqrt(j + 0.5);
			n.x = Math.cos(turn) * spread * 0.6 + Math.cos(j * 2.4) * r;
			n.y = Math.sin(turn) * spread * 0.6 + Math.sin(j * 2.4) * r;
		});
	});
	for (const n of nodes) n.vx = n.vy = 0;

	for (let t = 0; t < TICKS; t++) {
		const heat = 1 - t / TICKS;
		for (let i = 0; i < nodes.length; i++) {
			const a = nodes[i];
			for (let j = i + 1; j < nodes.length; j++) {
				const b = nodes[j];
				const dx = a.x - b.x;
				const dy = a.y - b.y;
				const f = (PUSH * heat) / Math.max(dx * dx + dy * dy, 100);
				a.vx += dx * f * 0.1;
				a.vy += dy * f * 0.1;
				b.vx -= dx * f * 0.1;
				b.vy -= dy * f * 0.1;
			}
		}
		for (const [a, b] of edges) {
			const dx = b.x - a.x;
			const dy = b.y - a.y;
			const d = Math.hypot(dx, dy) || 1;
			// a file with few links follows them; two hubs barely pull each other
			const pull = ((d - LENGTH) / d) * heat * (0.7 / Math.min(a.near.size, b.near.size));
			const lean = a.near.size / (a.near.size + b.near.size);
			a.vx += dx * pull * (1 - lean);
			a.vy += dy * pull * (1 - lean);
			b.vx -= dx * pull * lean;
			b.vy -= dy * pull * lean;
		}
		for (const { files } of folders) {
			const cx = files.reduce((s, n) => s + n.x, 0) / files.length;
			const cy = files.reduce((s, n) => s + n.y, 0) / files.length;
			for (const n of files) {
				n.vx += (cx - n.x) * 0.05 * heat - n.x * 0.02 * heat;
				n.vy += (cy - n.y) * 0.05 * heat - n.y * 0.02 * heat;
			}
		}
		for (const n of nodes) {
			if (n.id === HARNESS) {
				n.x = n.y = 0;
				continue;
			}
			n.x += n.vx *= 0.6;
			n.y += n.vy *= 0.6;
		}
	}
}
