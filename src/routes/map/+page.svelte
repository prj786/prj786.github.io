<script>
	// The map of the project's memory: every md file of the vault and the links
	// between them, with AGENTS.md — where an agent session starts — in the
	// middle. Not in the menu, the footer or the sitemap: the way in is typing
	// the path. The vault itself is public (github.com/prj786/ewe-map).
	//
	// The graph is a canvas; the list beside it holds the same files, so
	// nothing here needs a pointer. Colors and type come from the tokens, read
	// off the page when it paints.
	import { onMount, tick } from 'svelte';
	import Icon from '$lib/Icon.svelte';
	import { build, layout, HARNESS } from '$lib/map/graph.js';

	const VAULT = '/ewe-map/';

	let phase = $state('loading');
	let graph = $state.raw(null);
	let picked = $state.raw(null);
	let hover = $state.raw(null);
	let query = $state('');
	let open = $state('');
	let canvas = $state();
	let panel = $state();

	const found = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q || !graph) return null;
		return graph.nodes
			.filter((n) => n.title.toLowerCase().includes(q) || n.file.toLowerCase().includes(q))
			.sort((a, b) => b.near.size - a.near.size);
	});
	// what stands out on the map; everything else steps back
	const lit = $derived.by(() => {
		const one = picked ?? hover;
		if (one) return new Set([one, ...one.near]);
		if (found) return new Set(found);
		if (open && graph) return new Set(graph.folders.find((f) => f.name === open)?.files);
		return null;
	});

	const href = (n) => VAULT + n.id.split('/').map(encodeURIComponent).join('/');
	const folderName = (name) => name || 'At the top';
	const files = (n) => `${n} ${n === 1 ? 'file' : 'files'}`;

	// ── the view ────────────────────────────────────────────────────────
	let view = { x: 0, y: 0, k: 1 };
	let size = { w: 0, h: 0 };
	let queued = 0;
	const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
	const radius = (n) => (n.id === HARNESS ? 9 : 2.5 + Math.sqrt(n.near.size) * 0.9) * clamp(view.k, 0.45, 2);
	const at = (n) => [n.x * view.k + view.x, n.y * view.k + view.y];

	function repaint() {
		if (!queued) queued = requestAnimationFrame(paint);
	}
	function fit() {
		if (!graph || !size.w) return;
		const xs = graph.nodes.map((n) => n.x);
		const ys = graph.nodes.map((n) => n.y);
		const [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
		const k = Math.min((size.w - 96) / (r - l), (size.h - 96) / (b - t));
		view = { k, x: size.w / 2 - ((l + r) / 2) * k, y: size.h / 2 - ((t + b) / 2) * k };
		repaint();
	}
	function zoom(by, x = size.w / 2, y = size.h / 2) {
		const k = clamp(view.k * by, 0.2, 6);
		const f = k / view.k;
		view = { k, x: x - (x - view.x) * f, y: y - (y - view.y) * f };
		repaint();
	}

	function paint() {
		queued = 0;
		const ctx = canvas?.getContext('2d');
		if (!ctx || !graph) return;
		const css = getComputedStyle(document.documentElement);
		const token = (name) => css.getPropertyValue(name).trim();
		const line = token('--border-strong');
		const accent = token('--accent');
		const dot = token('--text-muted');
		const strong = token('--text-primary');
		const ground = token('--surface-base');
		const text = getComputedStyle(canvas);
		const fontSize = parseFloat(text.fontSize);
		const one = picked ?? hover;

		const dpr = window.devicePixelRatio || 1;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, size.w, size.h);

		ctx.lineWidth = 1;
		for (const mine of [false, true]) {
			ctx.beginPath();
			for (const [a, b] of graph.edges) {
				if ((one && (a === one || b === one)) !== mine && (mine || one)) continue;
				ctx.moveTo(...at(a));
				ctx.lineTo(...at(b));
			}
			ctx.globalAlpha = mine ? 0.8 : lit ? 0.1 : 0.24;
			ctx.strokeStyle = mine ? accent : line;
			if (!mine || one) ctx.stroke();
		}

		for (const n of graph.nodes) {
			const on = !lit || lit.has(n);
			ctx.globalAlpha = on ? 1 : 0.25;
			ctx.fillStyle = n === one || n.id === HARNESS ? accent : lit && on ? strong : dot;
			ctx.beginPath();
			ctx.arc(...at(n), radius(n), 0, Math.PI * 2);
			ctx.fill();
		}

		// names: the ones that matter first, and only where there is room
		ctx.font = `${text.fontWeight} ${fontSize}px ${text.fontFamily}`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'top';
		ctx.lineJoin = 'round';
		ctx.strokeStyle = ground;
		ctx.lineWidth = 4;
		const rank = (n) => (n === one ? 1e6 : n.id === HARNESS ? 1e5 : 0) + n.near.size;
		const taken = [];
		for (const n of graph.nodes.filter((n) => !lit || lit.has(n)).sort((a, b) => rank(b) - rank(a))) {
			const [x, y] = at(n);
			if (x < 0 || y < 0 || x > size.w || y > size.h) continue;
			const name = n.title.length > 34 ? n.title.slice(0, 33).trimEnd() + '…' : n.title;
			const w = ctx.measureText(name).width / 2 + 4;
			const top = y + radius(n) + 3;
			const box = [x - w, top, x + w, top + fontSize + 3];
			if (taken.some((t) => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1])) continue;
			taken.push(box);
			ctx.globalAlpha = 1;
			ctx.strokeText(name, x, top);
			ctx.fillStyle = n === one || n.id === HARNESS || (lit && one) ? strong : dot;
			ctx.fillText(name, x, top);
		}
		ctx.globalAlpha = 1;
	}

	// ── picking ─────────────────────────────────────────────────────────
	async function pick(n) {
		picked = n;
		hover = null;
		if (!n) return;
		// a file picked in the list may be off the map's edge
		const [x, y] = at(n);
		if (x < 48 || y < 48 || x > size.w - 48 || y > size.h - 48) {
			view = { ...view, x: view.x + size.w / 2 - x, y: view.y + size.h / 2 - y };
		}
		await tick();
		panel?.scrollTo(0, 0);
	}
	function under(x, y) {
		let best = null;
		let near = Infinity;
		for (const n of graph?.nodes ?? []) {
			const [nx, ny] = at(n);
			const d = Math.hypot(nx - x, ny - y) - radius(n);
			if (d < 8 && d < near) [best, near] = [n, d];
		}
		return best;
	}

	// one finger or the mouse moves the map, two fingers zoom it
	const fingers = new Map();
	let moved = 0;
	const spot = (e) => {
		const r = canvas.getBoundingClientRect();
		return [e.clientX - r.left, e.clientY - r.top];
	};
	function down(e) {
		canvas.setPointerCapture(e.pointerId);
		fingers.set(e.pointerId, spot(e));
		if (fingers.size === 1) moved = 0;
	}
	function move(e) {
		const [x, y] = spot(e);
		const was = fingers.get(e.pointerId);
		if (!was) {
			if (e.pointerType === 'mouse') hover = under(x, y);
			return;
		}
		const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1];
		fingers.set(e.pointerId, [x, y]);
		moved += Math.hypot(x - was[0], y - was[1]);
		if (other) {
			const before = Math.hypot(was[0] - other[0], was[1] - other[1]) || 1;
			zoom(Math.hypot(x - other[0], y - other[1]) / before, other[0], other[1]);
		} else if (moved > 4) {
			view = { ...view, x: view.x + x - was[0], y: view.y + y - was[1] };
			repaint();
		}
	}
	function up(e) {
		const had = fingers.delete(e.pointerId);
		if (had && e.type === 'pointerup' && !fingers.size && moved <= 4) pick(under(...spot(e)));
	}
	function wheel(e) {
		e.preventDefault();
		zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0015)), ...spot(e));
	}

	$effect(() => {
		// what the picture depends on besides the view
		void [lit, picked, hover, graph];
		repaint();
	});

	async function load() {
		phase = 'loading';
		try {
			const answer = await fetch(`${VAULT}static/contentIndex.json`);
			if (!answer.ok) throw new Error(`${answer.status}`);
			const g = build(await answer.json());
			layout(g);
			graph = g;
			phase = 'ready';
			fit();
		} catch {
			phase = 'failed';
		}
	}

	onMount(() => {
		const resized = new ResizeObserver(([entry]) => {
			const first = !size.w;
			size = { w: entry.contentRect.width, h: entry.contentRect.height };
			const dpr = window.devicePixelRatio || 1;
			canvas.width = Math.round(size.w * dpr);
			canvas.height = Math.round(size.h * dpr);
			if (first) fit();
			else repaint();
		});
		resized.observe(canvas);
		// the scheme: the header's switch, or the system's
		const themed = new MutationObserver(repaint);
		themed.observe(document.documentElement, { attributeFilter: ['data-theme'] });
		const system = window.matchMedia('(prefers-color-scheme: light)');
		system.addEventListener('change', repaint);
		canvas.addEventListener('wheel', wheel, { passive: false });
		document.fonts?.ready.then(repaint);
		load();
		return () => {
			resized.disconnect();
			themed.disconnect();
			system.removeEventListener('change', repaint);
			cancelAnimationFrame(queued);
		};
	});
</script>

<svelte:head>
	<title>Map — ewe</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<svelte:window onkeydown={(e) => e.key === 'Escape' && picked && pick(null)} />

{#snippet file(n)}
	<li>
		<button class="file" type="button" onclick={() => pick(n)}>
			<span>{n.title}</span><span class="count">{n.near.size}</span>
		</button>
	</li>
{/snippet}

<div class="map">
	<div class="stage">
		<canvas
			bind:this={canvas}
			class:over={hover}
			aria-label="The files of the vault as dots, and the links between them as lines. The list beside it has the same files."
			role="img"
			onpointerdown={down}
			onpointermove={move}
			onpointerup={up}
			onpointercancel={up}
			onpointerleave={() => (hover = null)}
		></canvas>
		{#if phase !== 'ready'}
			<div class="wait" role="status">
				{#if phase === 'loading'}
					<p>Reading the vault…</p>
				{:else}
					<p>The vault’s index didn’t load.</p>
					<div class="btns">
						<button class="btn" type="button" onclick={load}>Try again</button>
						<a class="btn ghost" href="https://prj786.github.io/ewe-map/">Open the vault</a>
					</div>
				{/if}
			</div>
		{:else}
			<div class="tools">
				<button type="button" onclick={() => zoom(1.4)} aria-label="Zoom in" title="Zoom in"><Icon name="plus" size={16} /></button>
				<button type="button" onclick={() => zoom(1 / 1.4)} aria-label="Zoom out" title="Zoom out"><Icon name="minus" size={16} /></button>
				<button type="button" onclick={fit} aria-label="Show everything" title="Show everything"><Icon name="maximize" size={16} /></button>
			</div>
		{/if}
	</div>

	<aside bind:this={panel} aria-label="Files">
		{#if picked}
			<button class="back" type="button" onclick={() => pick(null)}><Icon name="arrow-left" size={16} /> All files</button>
			<h1>{picked.title}</h1>
			{#if picked.id === HARNESS}
				<p>
					The file every agent session on ewe starts from. It lives in the ewe workspace, not in the
					vault, and sends the agent to these notes first.
				</p>
			{:else}
				<p class="path">{picked.file}</p>
				<a class="btn primary" href={href(picked)} rel="external">Read it</a>
			{/if}
			{#each [['Links to', picked.to], ['Linked from', picked.from]] as [name, list]}
				{#if list.length}
					<h2>{name} <span class="count">{list.length}</span></h2>
					<ul>{#each list as n (n.id)}{@render file(n)}{/each}</ul>
				{/if}
			{/each}
		{:else}
			<h1>Map</h1>
			<p>
				ewe’s memory: the md files that guide every change, and how they link.
				{#if graph}{files(graph.nodes.length)}, {graph.edges.length.toLocaleString('en')} links.{/if}
			</p>
			<label class="search">
				<Icon name="search" size={16} />
				<input type="search" placeholder="Find a file" aria-label="Find a file" bind:value={query} disabled={!graph} />
			</label>
			{#if found}
				{#if found.length}
					<ul>{#each found as n (n.id)}{@render file(n)}{/each}</ul>
				{:else}
					<p>No file is called that.</p>
				{/if}
			{:else if graph}
				{#each graph.folders as f (f.name)}
					<button
						class="folder"
						type="button"
						aria-expanded={open === f.name}
						onclick={() => (open = open === f.name ? null : f.name)}
					>
						<Icon name="folder" size={16} /><span>{folderName(f.name)}</span><span class="count">{f.files.length}</span>
					</button>
					{#if open === f.name}
						<ul class="in">{#each f.files as n (n.id)}{@render file(n)}{/each}</ul>
					{/if}
				{/each}
			{/if}
		{/if}
	</aside>
</div>

<style>
	.map {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 21rem;
		height: calc(100dvh - var(--header-h));
		min-height: 28rem;
	}
	.stage {
		position: relative;
		min-width: 0;
		overflow: hidden;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		touch-action: none;
		cursor: grab;
		font-size: var(--font-size-xs);
	}
	canvas:active {
		cursor: grabbing;
	}
	canvas.over {
		cursor: pointer;
	}
	.wait {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-md);
	}
	.wait .btns {
		margin: 0;
	}
	.tools {
		position: absolute;
		left: var(--space-md);
		bottom: var(--space-md);
		display: flex;
		background: var(--surface-raised);
		border: var(--border-width-1) solid var(--border-subtle);
		border-radius: var(--primary);
		overflow: hidden;
	}
	.tools button {
		display: grid;
		place-items: center;
		width: var(--control-lg);
		height: var(--control-lg);
	}

	aside {
		overflow-y: auto;
		padding: var(--space-md);
		border-left: var(--border-width-1) solid var(--border-subtle);
	}
	h1 {
		font-size: var(--font-size-xl);
		line-height: var(--line-height-xl);
		letter-spacing: 0;
		overflow-wrap: anywhere;
	}
	h2 {
		margin: var(--space-lg) 0 0;
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		letter-spacing: 0;
	}
	aside p {
		margin: var(--space-xs) 0 0;
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
	}
	.path {
		color: var(--text-muted);
		overflow-wrap: anywhere;
	}
	aside .btn {
		margin-top: var(--space-md);
	}
	ul {
		list-style: none;
		margin: var(--space-xs) 0 0;
		padding: 0;
	}
	ul.in {
		margin: 0 0 var(--space-xs);
		padding-left: calc(var(--space-s) + var(--space-md));
	}
	li {
		margin: 0;
	}

	aside button,
	.tools button {
		border: 0;
		background: none;
		color: var(--text-secondary);
		font: inherit;
		cursor: pointer;
	}
	aside button {
		display: flex;
		align-items: center;
		gap: var(--space-s);
		width: 100%;
		min-height: var(--control-md);
		padding: var(--space-xs) var(--space-s);
		border-radius: var(--primary);
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		text-align: left;
	}
	aside button:hover,
	.tools button:hover {
		background: var(--surface-hover);
		color: var(--text-primary);
	}
	aside button:active,
	.tools button:active {
		background: var(--surface-pressed);
	}
	.folder[aria-expanded='true'] {
		color: var(--text-primary);
	}
	.back {
		width: auto;
		margin: 0 0 var(--space-s) calc(-1 * var(--space-s));
	}
	aside button span:not(.count) {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}
	.count {
		color: var(--text-muted);
		font-weight: var(--font-weight-regular);
		font-variant-numeric: tabular-nums;
	}

	.search {
		display: flex;
		align-items: center;
		gap: var(--space-s);
		height: var(--control-lg);
		margin: var(--space-md) 0 var(--space-s);
		padding: 0 var(--space-s);
		background: var(--surface-sunken);
		border: var(--border-width-1) solid var(--border-strong);
		border-radius: var(--primary);
		color: var(--text-muted);
	}
	.search:focus-within {
		border-color: var(--focus-ring);
	}
	.search input {
		flex: 1;
		min-width: 0;
		border: 0;
		outline: 0;
		background: none;
		color: var(--text-primary);
		font: inherit;
		font-size: var(--font-size-md);
	}
	.search input::placeholder {
		color: var(--text-muted);
	}

	@media (max-width: 52rem) {
		.map {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: 60dvh auto;
			height: auto;
		}
		aside {
			overflow: visible;
			border-left: 0;
			border-top: var(--border-width-1) solid var(--border-subtle);
		}
	}
</style>
