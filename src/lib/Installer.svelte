<script>
	// A drawing of the installer's Summary screen — the one that matters, because
	// it is the last moment before anything is written and the only place the
	// machine's decisions are all visible at once.
	const STEPS = [
		'Language', 'Keyboard', 'Network', 'Time & place', 'Disk', 'Your login',
		'Your ewe account', 'Plugins', 'Apps', 'Summary', 'Install'
	];
	const DONE = STEPS.indexOf('Summary');
	const CHOSE = [
		['Language', 'ქართული — Georgian'],
		['Keyboards', 'English (US), Georgian'],
		['Time zone', 'Asia/Tbilisi — detected'],
		['Your login', 'you · ewe-laptop'],
		['ewe’s apps', 'all ten, ewe Safe and ewe Mobile too'],
		['Plugins', 'Dock · Music · Clipboard & emoji'],
		['More apps', 'VLC · Spotify (in Komble)']
	];
	const DECIDED = [
		'btrfs · @ + @home · zstd',
		'systemd-boot',
		'hibernate: RAM + 2 GB',
		'linux + microcode',
		'GPU drivers matched',
		'PipeWire · NetworkManager · greetd'
	];
</script>

<figure class="frame">
	<div class="win">
		<nav class="rail">
			{#each STEPS as s, i}
				<div class="step" class:done={i < DONE} class:now={i === DONE}>
					<span class="pip">{i < DONE ? '✓' : i + 1}</span>
					<span class="nm">{s}</span>
				</div>
			{/each}
			<div class="quit"><span class="pip">✕</span><span class="nm">Quit</span></div>
		</nav>

		<div class="body">
			<h4>Summary</h4>
			<p class="sub">Read it once. This is the moment before anything is touched.</p>

			<dl class="chose">
				{#each CHOSE as [k, v]}
					<div><dt>{k}</dt><dd>{v}</dd></div>
				{/each}
				<div class="danger">
					<dt>Disk</dt>
					<dd>/dev/nvme0n1 · 512 GB — <strong>erased entirely</strong></dd>
				</div>
			</dl>

			<div class="decided">
				<span class="lbl">Decided by ewe</span>
				<div class="chips">
					{#each DECIDED as d}<span class="chip">{d}</span>{/each}
				</div>
			</div>

			<div class="foot">
				<span class="ghost">Back</span>
				<span class="note">Nothing has been changed yet.</span>
				<span class="go">Erase /dev/nvme0n1 and install ewe</span>
			</div>
		</div>
	</div>
</figure>

<style>
	.frame {
		container-type: inline-size;
		margin: 1.6rem 0 0;
		width: 100%;
	}
	.win {
		display: flex;
		aspect-ratio: 16 / 10;
		background: var(--surface-base);
		border: var(--border-width-1) solid var(--border-subtle);
		border-radius: var(--rounded);
		overflow: hidden;
		font-size: 1.55cqw;
		color: var(--text-primary);
	}

	.rail {
		flex: none;
		width: 26%;
		background: var(--surface-sunken);
		border-right: var(--border-width-1) solid var(--border-subtle);
		padding: 2cqw 1.4cqw;
		display: flex;
		flex-direction: column;
		gap: 1.1cqw;
	}
	.step {
		display: flex;
		align-items: center;
		gap: 0.8cqw;
		font-size: 0.85em;
		color: var(--text-muted);
	}
	.pip {
		width: 1.9cqw;
		height: 1.9cqw;
		border-radius: var(--fully-rounded);
		border: var(--border-width-1) solid var(--border-strong);
		display: grid;
		place-items: center;
		font-size: 0.75em;
		flex: none;
	}
	.step.done {
		color: var(--text-secondary);
	}
	.step.done .pip {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--on-accent);
	}
	.step.now {
		color: var(--text-primary);
	}
	.step.now .pip {
		border-color: var(--accent-text);
		color: var(--accent-text);
	}

	.body {
		flex: 1;
		padding: 2.2cqw 2.4cqw;
		display: flex;
		flex-direction: column;
		min-width: 0;
	}
	h4 {
		margin: 0;
		font-size: 1.5em;
		font-weight: 500;
		letter-spacing: -0.02em;
	}
	.sub {
		margin: 0.3cqw 0 0;
		font-size: 0.82em;
		color: var(--text-muted);
	}

	.chose {
		margin: 1.6cqw 0 0;
		display: flex;
		flex-direction: column;
	}
	.chose > div {
		display: flex;
		justify-content: space-between;
		gap: 1cqw;
		padding: 0.75cqw 0;
		border-bottom: var(--border-width-1) solid var(--border-subtle);
		font-size: 0.82em;
	}
	.chose dt {
		color: var(--text-muted);
		flex: none;
	}
	.chose dd {
		margin: 0;
		color: var(--text-primary);
		text-align: right;
	}
	.danger dd {
		color: var(--danger);
	}

	.decided {
		margin-top: 1.6cqw;
		background: var(--surface-raised);
		border: var(--border-width-1) solid var(--border-subtle);
		border-radius: 1.1cqw;
		padding: 1.1cqw 1.2cqw;
	}
	.lbl {
		font-size: 0.68em;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5cqw;
		margin-top: 0.8cqw;
	}
	.chip {
		font-size: 0.72em;
		color: var(--text-secondary);
		background: var(--surface-base);
		border: var(--border-width-1) solid var(--border-subtle);
		border-radius: 0.6cqw;
		padding: 0.35cqw 0.7cqw;
	}

	.foot {
		margin-top: auto;
		padding-top: 1.6cqw;
		display: flex;
		align-items: center;
		gap: 0.8cqw;
	}
	/* Back on the left, the install button on the right: the footer the
	   installer has had since 0.19, with the button always in sight */
	.note {
		margin-left: auto;
		font-size: 0.72em;
		color: var(--text-muted);
	}
	.quit {
		margin-top: auto;
		display: flex;
		align-items: center;
		gap: 0.8cqw;
		font-size: 0.85em;
		color: var(--text-muted);
	}
	.quit .pip {
		border-color: transparent;
	}
	.ghost,
	.go {
		font-size: 0.82em;
		border-radius: 0.7cqw;
		padding: 0.6cqw 1.4cqw;
	}
	.ghost {
		color: var(--text-primary);
		background: var(--surface-raised);
		border: var(--border-width-1) solid var(--border-strong);
	}
	.go {
		background: var(--danger);
		color: var(--on-status);
	}
</style>
