<script>
	// ewe's logo, drawn in place so it follows the page: the windows and the ring
	// are the text color, the head is the accent (--logo-head, app.css). `mono` is
	// one ink. `only` keeps one part solid and fades the rest: windows, head,
	// earring, or lines (the construction lines the whole thing stands on).
	import { VIEW, WINDOWS, HEAD, RING_BACK, RING_FRONT } from './logo.js';

	let { size = 24, mono = false, only = '' } = $props();
	const faded = (part) => (only !== '' && only !== part ? 'faded' : '');
	// a square box, but the drawing is wider than it is tall: crop the air
	const [x, y, w] = VIEW.split(' ').map(Number);
	const h = Math.round(w * 0.79);
	// the earring is the smallest part: on its own it gets a round lens
	const lens = $derived(only === 'earring');
	const view = $derived(lens ? '10 208 92 92' : [x, y + Math.round((w - h) / 2), w, h].join(' '));
</script>

<svg
	class="logo"
	class:mono
	class:lens
	viewBox={view}
	width={size}
	height={lens ? size : Math.round((size * h) / w)}
	aria-hidden="true"
	focusable="false"
>
	<path class={faded('windows')} d={WINDOWS} />
	<path class="back {faded('earring')}" d={RING_BACK} />
	<path class="head {faded('head')}" d={HEAD} />
	<path class={faded('earring')} d={RING_FRONT} />
	{#if only === 'lines'}
		<path class="lines" d="M128 {y}V{y + w}M280 {y}V{y + w}M388 {y}V{y + w}M{x} 256H{x + w}" />
	{/if}
</svg>

<style>
	.logo {
		display: block;
		flex: none;
		fill: currentColor;
		overflow: hidden;
	}
	.lens {
		border-radius: var(--fully-rounded);
		background: var(--surface-raised);
	}
	.head {
		fill: var(--logo-head);
	}
	.mono .head {
		fill: currentColor;
	}
	.back {
		opacity: 0.65;
	}
	.faded {
		opacity: 0.22;
	}
	.lines {
		fill: none;
		stroke: var(--logo-head);
		stroke-width: 14;
	}
</style>
