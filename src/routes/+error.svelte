<script>
	import { page } from '$app/stores';
	import Logo from '$lib/Logo.svelte';
</script>

<svelte:head><title>{$page.status} — ewe</title></svelte:head>

<div class="wrap page center">
	<Logo size={96} />
	<h1>{$page.status}</h1>
	<p class="lede">{$page.error?.message ?? 'This one wandered off.'}</p>
	<div class="btns">
		<a class="btn primary" href="/">Back to the flock</a>
		<a class="btn" href="/docs/">Docs</a>
	</div>
</div>

<style>
	.center {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: var(--space-md);
		padding-top: var(--space-xl);
		padding-bottom: var(--space-xl);
	}
	.center p {
		max-width: 28rem;
	}
</style>
