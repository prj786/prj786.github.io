<script>
	// The front page's moving picture (intro.js). It plays once when the page opens
	// and again on the button. What stands there before, after, without JavaScript
	// and with reduced motion is the finished logo, drawn in the page's own colors.
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import { frame, DUR } from './intro.js';
	import { WINDOWS, HEAD, RING_BACK, RING_FRONT } from './logo.js';

	let run = $state();
	let playing = $state(false);
	let ready = $state(false);
	let raf = 0;

	// read per frame: the scheme toggle and the accent work while it plays
	function palette() {
		const css = getComputedStyle(run);
		const v = (name) => css.getPropertyValue(name).trim();
		return {
			bg: v('--surface-base'), raised: v('--surface-raised'), line: v('--border-subtle'),
			ink: v('--text-primary'), muted: v('--text-muted'), accent: v('--logo-head')
		};
	}

	export function play() {
		cancelAnimationFrame(raf);
		playing = true;
		let start = 0;
		const step = (now) => {
			start ||= now;
			const t = (now - start) / 1000;
			if (t >= DUR) {
				playing = false;
				return;
			}
			run.innerHTML = frame(t, palette());
			raf = requestAnimationFrame(step);
		};
		run.innerHTML = frame(0, palette());
		raf = requestAnimationFrame(step);
	}

	onMount(() => {
		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
		ready = true;
		return () => cancelAnimationFrame(raf);
	});
</script>

<div class="intro" class:ready>
	<svg
		class="still"
		class:hidden={playing}
		viewBox="0 0 1600 1000"
		role="img"
		aria-label="ewe's logo: five tiled windows make a sheep's body, with the sheep's head in the accent color on the left and an earring through its ear."
	>
		<g transform="translate(365.65 64.8) scale(1.7)">
			<path d={WINDOWS} />
			<path class="back" d={RING_BACK} />
			<path class="head" d={HEAD} />
			<path d={RING_FRONT} />
		</g>
	</svg>
	<svg class="run" class:hidden={!playing} viewBox="0 0 1600 1000" aria-hidden="true" bind:this={run}></svg>
	<button class="again" class:hidden={playing || !ready} onclick={play}>
		<Icon name="rotate-ccw" size={15} /> Play again
	</button>
</div>

<style>
	.intro {
		position: relative;
		aspect-ratio: 8 / 5;
		border-radius: var(--rounded);
		border: var(--border-width-1) solid var(--border-subtle);
		background: var(--surface-base);
		overflow: hidden;
	}
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.still {
		fill: var(--text-primary);
	}
	.still .head {
		fill: var(--logo-head);
	}
	.back {
		opacity: 0.65;
	}
	.hidden {
		visibility: hidden;
	}
	/* no flash of the finished logo before the first frame */
	@media (prefers-reduced-motion: no-preference) {
		:global(html.js) .intro:not(.ready) .still {
			visibility: hidden;
		}
	}
	.again {
		position: absolute;
		right: var(--space-s);
		bottom: var(--space-s);
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		height: var(--control-md);
		padding: 0 var(--space-s);
		border: 0;
		border-radius: var(--primary);
		background: transparent;
		color: var(--text-muted);
		font: inherit;
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		cursor: pointer;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}
	.again:hover {
		background: var(--surface-hover);
		color: var(--text-primary);
	}
</style>
