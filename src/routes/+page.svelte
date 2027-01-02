<script>
	import Icon from '$lib/Icon.svelte';
	import Intro from '$lib/Intro.svelte';
	import Logo from '$lib/Logo.svelte';
	import { VERSION, ISO_SIZE } from '$lib/release.js';
	import { accentRamp, RAMP_STEPS, EWELLOW, ACCENT_PRESETS, ACCENT_STEP } from '$lib/theme-engine.js';

	// the parts ewe is assembled from — named, not hidden
	const STACK = [
		'Arch Linux', 'Hyprland', 'Quickshell', 'btrfs', 'systemd-boot', 'PipeWire',
		'NetworkManager', 'greetd', 'Nextcloud', 'KDE Connect', 'Lucide', 'Geist'
	];

	// the installer's six questions, in the order it asks them
	const ASKS = [
		['type', 'Your language', 'Every language, named in its own words. Your keyboard, spelling and typing follow from it.'],
		['keyboard', 'Your keyboard', 'Suggested from your language, with a field to try it. Several? Super+Space switches.'],
		['globe', 'Your place', 'Timezone detected — two providers have to agree — and how dates and numbers look.'],
		['hard-drive', 'Which disk', "The whole disk is erased, and you're told so twice."],
		['circle-user', 'Who you are', 'Name, a password typed twice, a name for the computer — and your ewe account, if you have one.'],
		['puzzle', 'Plugins and apps', 'ewe’s eleven apps come with every install. Then the dock, Shaun and more, and apps for day one — nothing ticked.']
	];

	// Two accents through the same engine /theming/ runs live, derived at
	// build time: the gold ewe ships with, and the orange preset.
	const RAMPS = [
		[EWELLOW, 'ewe ships with'],
		['#ff9f0a', 'of the orange preset']
	].map(([hex, who]) => ({ who, ramp: accentRamp(hex) }));

	// The logo's parts, each one a trait of ewe's character (a part is never "this
	// is feature X"). The last one is what the construction drawing shows and the
	// logo does not: the lines underneath.
	const IDEAS = [
		{
			part: 'windows',
			title: 'Calm',
			body: 'Open a window and the others move over to make room. Nothing hides behind anything and there is nothing to arrange, however much you have going on. That is the body of ewe: steady, and in order without being told.'
		},
		{
			part: 'head',
			title: 'A mind of its own',
			body: 'Somebody has to decide: which file system, which drivers, which mail app. ewe decides, shows you every answer before it writes anything, and makes its own apps so that they all match. The head wears your accent color, and so does the rest of the desktop.'
		},
		{
			part: 'earring',
			title: 'Open to more',
			body: 'A farm tags a sheep’s ear to say whose it is. ewe wears a ring instead, one it chose. It is complete as it is, and made to be added to: a dock, your phone, your music, something you wrote yourself. Put them on, take them off, and ewe is still ewe.'
		},
		{
			part: 'lines',
			title: 'Nothing to hide',
			body: 'The logo does not show these lines, but every part of it stands on them. In ewe that is ewe.conf: your whole setup in one file you can read, kept in your own Nextcloud and never on a server of ours.'
		}
	];
	let part = $state('');

	// The accents of Settings → Appearance; on a light page the head takes the
	// accent's darker step, the way it does on the desktop.
	const ACCENTS = ACCENT_PRESETS.map(({ name, hex }) => ({
		name,
		dark: hex,
		light: accentRamp(hex)[ACCENT_STEP.light['accent-pressed']]
	}));
	let accent = $state(ACCENTS[0]);
	const recolor = $derived(`--head-dark:${accent.dark};--head-light:${accent.light}`);
</script>

<svelte:head>
	<title>ewe — a complete Arch-based operating system</title>
	<meta
		name="description"
		content="ewe is an Arch-based operating system that installs from one ISO in about ten minutes. It asks what's personal — keyboard, place, disk, who you are, which plugins — and decides everything technical for you."
	/>
</svelte:head>

<!-- ── hero ─────────────────────────────────────────────────────────────── -->
<section class="hero recolor" style={recolor}>
	<div class="wrap wide hero-in">
		<a class="news" href="/download/">
			<span class="dot"></span>ewe {VERSION} is out
			<Icon name="arrow-right" size={14} />
		</a>
		<h1 class="hero-title">A whole desktop, already <mark>decided</mark>.</h1>
		<p class="lede">
			ewe is a complete, Arch-based operating system. One ISO, about ten minutes, and a finished
			desktop with its own browser, password manager and companion.
		</p>
		<div class="btns center">
			<a class="btn primary lg" href="/download/">
				<Icon name="download" size={17} /> Download ewe <span class="sz">{ISO_SIZE}</span>
			</a>
			<a class="btn ghost lg" href="/docs/">Read the docs <Icon name="arrow-right" size={16} /></a>
		</div>
		<ul class="facts" aria-label="At a glance">
			<li>x86_64</li>
			<li>UEFI</li>
			<li>Rolling releases</li>
			<li>GPL-2.0</li>
		</ul>
	</div>

	<div class="wrap wide">
		<div class="stage">
			<Intro />
		</div>
		<p class="figcap center">
			<kbd>Super</kbd> + <kbd>Enter</kbd> opens a window, and the others make room. Five of them are the
			body of a sheep.
		</p>
	</div>
</section>

<!-- ── what the logo says ───────────────────────────────────────────────── -->
<section class="wrap wide block recolor" id="logo" style={recolor}>
	<div class="head">
		<p class="eyebrow">What ewe is like</p>
		<h2>The logo is a character.</h2>
	</div>
	<div class="idea">
		<figure class="plan">
			<svg class="cons" data-part={part || null} viewBox="-20 -20 552 552" role="img" aria-label="Construction drawing of the logo: dashed lines set the edges of the five windows, two circles make the head, and a tilted ring goes through its ear.">
				<g class="p-lines">
					<path d="M128 0L128 512"/>
					<path d="M272 0L272 512"/>
					<path d="M288 0L288 512"/>
					<path d="M380 0L380 512"/>
					<path d="M396 0L396 512"/>
					<path d="M488 0L488 512"/>
					<path d="M0 76L512 76"/>
					<path d="M0 436L512 436"/>
					<path d="M0 256L512 256"/>
				</g>
				<g class="p-windows">
					<path d="M164 76L264 76A8 8 0 0 1 272 84L272 428A8 8 0 0 1 264 436L164 436A36 36 0 0 1 128 400L128 384.7A6 6 0 0 1 133.5 378.8A61 61 0 0 0 188.4 326.8L194.1 287.2A6 6 0 0 1 201.1 282.2A64.1 64.1 0 0 0 230.4 280.6A36 36 0 0 0 256.2 244.2A79.3 79.3 0 0 0 199.7 172.2A6 6 0 0 1 196.4 169.8A82 82 0 0 0 133.6 133.2A6 6 0 0 1 128 127.2L128 112A36 36 0 0 1 164 76ZM296 76H372A8 8 0 0 1 380 84V256A8 8 0 0 1 372 264H296A8 8 0 0 1 288 256V84A8 8 0 0 1 296 76ZM296 280H372A8 8 0 0 1 380 288V428A8 8 0 0 1 372 436H296A8 8 0 0 1 288 428V288A8 8 0 0 1 296 280ZM404 76H452A36 36 0 0 1 488 112V224A8 8 0 0 1 480 232H404A8 8 0 0 1 396 224V84A8 8 0 0 1 404 76ZM404 248H480A8 8 0 0 1 488 256V400A36 36 0 0 1 452 436H404A8 8 0 0 1 396 428V256A8 8 0 0 1 404 248Z"/>
				</g>
				<g class="p-head">
					<path d="M79.6 183A58 58 0 0 1 176.4 183A30 30 0 0 0 192.8 195.2A55.3 55.3 0 0 1 232.2 245.4A12 12 0 0 1 223.6 257.5A40.1 40.1 0 0 1 187.4 250.4A8 8 0 0 0 174.5 255.5L164.6 323.3A37 37 0 0 1 91.4 323.3L81.5 255.5A8 8 0 0 0 68.6 250.4A40.1 40.1 0 0 1 65 252.9Q63.2 254 62.9 251.8A20 27 5 0 0 45.6 232A7 7 0 0 0 44.4 246A6 13 5 0 1 49.3 256.5Q49.3 258.7 47.1 259A40.1 40.1 0 0 1 32.4 257.5A12 12 0 0 1 23.8 245.4A55.3 55.3 0 0 1 63.2 195.2A30 30 0 0 0 79.6 183Z"/>
					<circle class="circle" cx="128" cy="215" r="58"/>
					<circle class="centre" cx="128" cy="215" r="2.5"/>
					<circle class="circle" cx="128" cy="318" r="37"/>
					<circle class="centre" cx="128" cy="318" r="2.5"/>
				</g>
				<g class="p-earring">
					<path d="M41.8 281.9A16 23 5 0 1 29.4 248.7L34.7 251.5A10 17 5 0 0 42.1 275.9Z"/>
					<path d="M45.3 236A16 23 5 0 1 41.3 281.8A16 23 5 0 1 27.5 264.7A16.6 16.6 0 0 0 41.8 275.9A10 17 5 0 0 44.7 242A3 3 0 0 1 45.3 236Z"/>
					<ellipse class="circle" cx="45" cy="259" rx="16" ry="23" transform="rotate(5 45 239)"/>
					<circle class="centre" cx="45" cy="239" r="2.5"/>
				</g>
			</svg>
			<figcaption>
				How it is built: a body 360 units square, 16 between the windows, 24 around the head. The head
				is two circles; the earring is a round ring seen at an angle.
			</figcaption>
		</figure>

		<ol class="ideas">
			{#each IDEAS as idea}
				<li onpointerenter={() => (part = idea.part)} onpointerleave={() => (part = '')}>
					<span class="glyph"><Logo size={56} only={idea.part} /></span>
					<div>
						<h3>{idea.title}</h3>
						<p>{idea.body}</p>
						{#if idea.part === 'head'}
							<div class="dots" role="group" aria-label="Try an accent color on the logo">
								{#each ACCENTS as a}
									<button
										aria-label={a.name}
										title={a.name}
										aria-pressed={accent.name === a.name}
										style="--dot:{a.dark}"
										onclick={() => (accent = a)}
									></button>
								{/each}
							</div>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</div>
	<p class="belief">
		Decided for you, never locked. Underneath it's ordinary Arch and free software: swap any app,
		remove any package, or fork the lot. <a href="/how/">How it works</a>
	</p>
</section>

<!-- ── built on ─────────────────────────────────────────────────────────── -->
<section class="parts" aria-label="Built on">
	<p class="eyebrow center">Assembled from parts you already trust</p>
	<ul class="track">
		{#each STACK as part}<li>{part}</li>{/each}
	</ul>
</section>

<!-- ── the six questions ────────────────────────────────────────────────── -->
<section class="wrap wide block">
	<div class="head">
		<p class="eyebrow">The installer</p>
		<h2>It asks six things.</h2>
		<p>
			Everything technical is decided by ewe, and shown to you on one summary screen before anything
			is written. All eleven of ewe's own apps come with every install. The last questions are which of
			the seventeen built-in plugins and which other apps you want — none is ticked for you.
		</p>
	</div>
	<ol class="asks">
		{#each ASKS as [icon, title, body], i}
			<li class="card">
				<span class="num">0{i + 1}</span>
				<span class="ico"><Icon name={icon} size={18} /></span>
				<h3>{title}</h3>
				<p>{body}</p>
			</li>
		{/each}
	</ol>
</section>

<!-- ── what you get ─────────────────────────────────────────────────────── -->
<section class="wrap wide block">
	<div class="head">
		<p class="eyebrow">What you get</p>
		<h2>A desktop, not a starting point.</h2>
		<p>
			The desktop, a browser, a password manager, a calendar, a software store and settings — all made by ewe,
			all matching. Then the plugins you choose. Nothing to assemble.
		</p>
	</div>

	<div class="bento">
		<a class="card act tile wide pic" href="/docs/desktop/">
			<div class="txt">
				<span class="ico"><Icon name="layout-panel-top" size={18} /></span>
				<h3>The desktop</h3>
				<p>
					Tap <code>Super</code> and every window spreads out. <code>Super+D</code> finds apps and
					files, <code>Super+Z</code> tucks a window away, and every display gets its own workspaces.
				</p>
				<span class="go">Find your way around <Icon name="arrow-right" size={14} /></span>
			</div>
			<picture>
				<source srcset="/img/launcher.webp" type="image/webp" />
				<img
					src="/img/launcher.jpg"
					alt="The launcher open over the desktop: a search field for apps, settings and files above a list of apps (ewe Browser, Safe, Settings, Sync, Files, kitty, Komble, mpv Media Player), the first one selected, and the keys to move, open and close along the bottom."
					width="1320"
					height="1030"
					loading="lazy"
					decoding="async"
				/>
			</picture>
		</a>
		<a class="card act tile" href="/docs/apps/komble/">
			<span class="ico"><Icon name="package" size={18} /></span>
			<h3>Komble</h3>
			<p>Apps from the Arch repos, the AUR and AppImages behind one search field — and updates in one click.</p>
			<span class="go">Komble <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/docs/apps/browser/">
			<span class="ico"><Icon name="compass" size={18} /></span>
			<h3>Web</h3>
			<p>The browser: Firefox's engine in an ewe window, with workspaces, split view and your passwords built in.</p>
			<span class="go">Web <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/docs/apps/safe/">
			<span class="ico"><Icon name="vault" size={18} /></span>
			<h3>Safe</h3>
			<p>A password manager of your own: logins, cards, passkeys and SSH keys, encrypted, in your Nextcloud.</p>
			<span class="go">Safe <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/docs/apps/mail/">
			<span class="ico"><Icon name="mail" size={18} /></span>
			<h3>Mail</h3>
			<p>Gmail and any other mailbox in one inbox. Read, reply, write and search, with an Undo for every send.</p>
			<span class="go">Mail <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/docs/apps/calendar/">
			<span class="ico"><Icon name="calendar" size={18} /></span>
			<h3>Calendar</h3>
			<p>Nextcloud, Google and calendars on this computer. Drag to move, undo a change, work offline. From ewe 0.63.</p>
			<span class="go">Calendar <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/theming/">
			<span class="ico"><Icon name="palette" size={18} /></span>
			<h3>Your colors, everywhere</h3>
			<p>Dark or light, any accent, or your wallpaper's colors — the whole desktop follows, live.</p>
			{#each RAMPS as r}
				<div class="ramp" title="The accent ramp {r.who}">
					{#each RAMP_STEPS as s}<span style="background:{r.ramp[s]}"></span>{/each}
				</div>
			{/each}
			<span class="go">How theming works <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/docs/apps/shaun/">
			<span class="ico"><Icon name="message-circle" size={18} /></span>
			<h3>Shaun, your companion</h3>
			<p>
				A small notch under the bar that shows what your AI agents are doing and lets you answer them,
				with quick switches and a chat for questions and commands. Nothing runs without your click.
			</p>
			<span class="go">Meet Shaun <Icon name="arrow-right" size={14} /></span>
		</a>
		<div class="card tile">
			<span class="ico"><Icon name="refresh-cw" size={18} /></span>
			<h3>Always up to date</h3>
			<p>It's Arch underneath: one update moves the system and the desktop forward together.</p>
		</div>
		<div class="card tile">
			<span class="ico"><Icon name="shield-check" size={18} /></span>
			<h3>The quiet parts</h3>
			<p>A silent boot, a desktop that restarts itself if it crashes, and sleep that protects your work.</p>
		</div>
		<a class="card act tile" href="/docs/plugins/">
			<span class="ico"><Icon name="git-branch" size={18} /></span>
			<h3>Make your own</h3>
			<p>A plugin is a little QML. <code>ewe-plugin create</code> gives you a working one to start from.</p>
			<span class="go">How plugins work <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile wide" href="/how/">
			<span class="ico"><Icon name="cloud" size={18} /></span>
			<h3>Your setup follows you</h3>
			<p>
				Your settings live in your own Nextcloud — never ours. On a new machine, sign in and get your
				desktop, your apps and your plugins back.
			</p>
			<span class="go">How it works <Icon name="arrow-right" size={14} /></span>
		</a>
		<a class="card act tile" href="/docs/plugins/built-in/">
			<span class="ico"><Icon name="puzzle" size={18} /></span>
			<h3>Seventeen plugins, your pick</h3>
			<p>
				The dock, Safe, Shaun, music, Places, clipboard, screenshots, mail, Slack, your phone, Cast to
				TV, VPN, SSH and more ship with ewe — and install only when you ask.
			</p>
			<span class="go">See all seventeen <Icon name="arrow-right" size={14} /></span>
		</a>
	</div>
	<p class="more center"><a href="/features/">All features →</a></p>
</section>

<!-- ── decided ──────────────────────────────────────────────────────────── -->
<section class="wrap wide block" id="decided">
	<div class="head">
		<p class="eyebrow">Decided by ewe</p>
		<h2>What you don't get asked.</h2>
		<p>
			The questions a normal Arch install makes you answer — and the answers ewe shows you on the
			summary screen before anything happens.
		</p>
	</div>
	<div class="scroll">
		<table class="versus">
			<thead>
				<tr>
					<th scope="col">A normal Arch install asks</th>
					<th scope="col"><Logo size={20} /> ewe decides</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<th scope="row">Which filesystem?</th>
					<td><Icon name="check" size={15} />btrfs, with <code>@</code> and <code>@home</code> subvolumes and zstd</td>
				</tr>
				<tr>
					<th scope="row">Which bootloader?</th>
					<td><Icon name="check" size={15} />systemd-boot, splash only — no menu unless you hold a key</td>
				</tr>
				<tr>
					<th scope="row">Which graphics driver?</th>
					<td><Icon name="check" size={15} />Matched to whatever GPUs it finds — Intel, AMD or NVIDIA</td>
				</tr>
				<tr>
					<th scope="row">Hibernation?</th>
					<td><Icon name="check" size={15} />Set up when there's a battery: a swapfile of RAM + 2 GB</td>
				</tr>
				<tr>
					<th scope="row">Sound, network, login?</th>
					<td><Icon name="check" size={15} />PipeWire, NetworkManager, greetd</td>
				</tr>
				<tr>
					<th scope="row">Which desktop, and how to theme it?</th>
					<td><Icon name="check" size={15} />Hyprland and ewe's own shell, themed end to end from one accent</td>
				</tr>
				<tr>
					<th scope="row">How do I update?</th>
					<td><Icon name="check" size={15} />The <code>[ewe]</code> repo is preconfigured — <code>pacman -Syu</code></td>
				</tr>
			</tbody>
		</table>
	</div>
</section>

<!-- ── honestly ─────────────────────────────────────────────────────────── -->
<section class="wrap wide block">
	<div class="finale">
		<span class="watermark" aria-hidden="true"><Logo size={208} mono /></span>
		<p class="eyebrow">Honestly</p>
		<h2>It's a beta.</h2>
		<p>
			ewe runs every day on real laptops and desktops, and most rough edges are gone. Install it on a
			machine you can reinstall, and if something breaks, tell us — a report is the most useful thing
			you can send.
		</p>
		<div class="btns center">
			<a class="btn primary lg" href="/download/"><Icon name="download" size={17} /> Get the ISO</a>
			<a class="btn lg" href="/docs/troubleshooting/">Known limitations <Icon name="arrow-right" size={16} /></a>
		</div>
	</div>
</section>

<style>
	/* ── hero ─────────────────────────────────────────────────────────── */
	.hero {
		padding-block: var(--space-lg) 0;
		text-align: center;
	}
	.hero-in {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	/* the release note: a Tag */
	.news {
		display: inline-flex;
		align-items: center;
		gap: var(--space-s);
		height: var(--control-md);
		padding: 0 calc(var(--space-s) + var(--space-xs));
		border-radius: var(--fully-rounded);
		background: var(--surface-raised);
		border: var(--border-width-1) solid var(--border-subtle);
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		color: var(--text-secondary);
		text-decoration: none;
		transition:
			background-color var(--dur-fast) var(--ease-out),
			color var(--dur-fast) var(--ease-out);
	}
	.news:hover {
		background: var(--surface-hover);
		color: var(--text-primary);
	}
	.dot {
		width: var(--space-s);
		height: var(--space-s);
		border-radius: var(--fully-rounded);
		background: var(--warning);
	}

	/* one line on a wide screen, so the whole picture fits under it */
	.hero-title {
		margin-top: var(--space-md);
		font-size: clamp(var(--font-size-4xl), 5.2vw, var(--font-size-6xl));
		line-height: 1.12;
		font-weight: var(--font-weight-light);
		letter-spacing: var(--tracking-tightest);
		text-wrap: balance;
	}
	/* one word marked, the way you would underline it on paper */
	mark {
		background: none;
		color: inherit;
		white-space: nowrap;
		box-shadow: inset 0 -0.11em 0 var(--accent);
	}

	.hero .lede {
		margin: var(--space-md) auto 0;
		max-width: 46rem;
		color: var(--text-primary);
	}
	.hero .btns {
		margin-top: var(--space-lg);
	}
	.sz {
		color: color-mix(in oklab, currentColor 70%, transparent);
		font-size: var(--font-size-md);
	}
	.facts {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		list-style: none;
		margin: var(--space-md) 0 0;
		padding: 0;
		max-width: none;
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		color: var(--text-secondary);
	}
	.facts li {
		margin: 0;
	}
	.facts li + li::before {
		content: '·';
		margin-inline: var(--space-s);
		color: var(--text-muted);
	}

	/* ── the intro: as large as still fits under the words ─────────────── */
	.stage {
		width: min(100%, max(20rem, (100svh - var(--header-h) - 24rem) * 1.6));
		margin: var(--space-lg) auto 0;
	}
	.hero kbd {
		font-size: var(--font-size-s);
	}

	/* ── what the logo says ──────────────────────────────────────────── */
	.idea {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: calc(var(--space-xl) + var(--space-md));
		align-items: start;
	}
	.plan {
		position: sticky;
		top: calc(var(--header-h) + var(--space-md));
		margin: 0;
	}
	.cons {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--rounded);
		border: var(--border-width-1) solid var(--border-subtle);
		background: var(--surface-raised);
		fill: var(--text-primary);
	}
	.cons g {
		transition: opacity var(--dur-base) var(--ease-out);
	}
	.p-lines {
		fill: none;
		stroke: var(--text-primary);
		stroke-opacity: 0.3;
		stroke-dasharray: 5 6;
	}
	.p-windows path,
	.p-head path,
	.p-earring path {
		fill-opacity: 0.2;
		transition:
			fill-opacity var(--dur-base) var(--ease-out),
			fill var(--dur-base) var(--ease-out);
	}
	.circle {
		fill: none;
		stroke: var(--text-primary);
		stroke-opacity: 0.75;
		stroke-width: 1.5;
	}
	.centre {
		fill: var(--logo-head);
	}
	/* the idea under the pointer lights its part of the drawing */
	.cons[data-part='windows'] .p-windows path,
	.cons[data-part='earring'] .p-earring path {
		fill-opacity: 1;
	}
	.cons[data-part='head'] .p-head path {
		fill: var(--logo-head);
		fill-opacity: 1;
	}
	.cons[data-part='lines'] .p-lines {
		stroke: var(--logo-head);
		stroke-opacity: 1;
		stroke-width: 2;
	}
	.plan figcaption {
		margin-top: var(--space-s);
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		color: var(--text-muted);
	}
	.ideas {
		display: grid;
		gap: var(--space-xl);
		margin: 0;
		padding: 0;
		list-style: none;
		max-width: none;
	}
	.ideas li {
		display: grid;
		grid-template-columns: 56px minmax(0, 1fr);
		gap: var(--space-lg);
		margin: 0;
	}
	.glyph {
		padding-top: var(--space-xs);
		color: var(--text-primary);
	}
	.ideas h3 {
		margin: 0;
		font-size: var(--font-size-xl);
		line-height: var(--line-height-xl);
		font-weight: var(--font-weight-medium);
	}
	.ideas p {
		margin: var(--space-s) 0 0;
		color: var(--text-secondary);
	}
	.dots {
		display: flex;
		flex-wrap: wrap;
		margin: var(--space-s) 0 0 calc(-1 * var(--space-xs));
	}
	/* a 24px dot in a 32px target */
	.dots button {
		width: var(--control-lg);
		height: var(--control-lg);
		padding: 0;
		border: var(--space-xs) solid transparent;
		border-radius: var(--fully-rounded);
		background: var(--dot) padding-box;
		cursor: pointer;
	}
	.dots button[aria-pressed='true'] {
		box-shadow: inset 0 0 0 var(--border-width-2) var(--text-primary);
	}
	.belief {
		margin: var(--space-xl) auto 0;
		max-width: 42rem;
		text-align: center;
		font-size: var(--font-size-lg);
		line-height: var(--line-height-lg);
		color: var(--text-secondary);
	}
	@media (max-width: 860px) {
		.idea {
			grid-template-columns: 1fr;
			gap: var(--space-xl);
		}
		.plan {
			position: static;
			max-width: 26rem;
			margin-inline: auto;
		}
	}
	@media (max-width: 520px) {
		.ideas li {
			grid-template-columns: 1fr;
			gap: var(--space-s);
		}
	}
	.figcap.center {
		text-align: center;
		margin-inline: auto;
	}

	/* ── built on ────────────────────────────────────────────────────── */
	.parts {
		margin-top: var(--space-xl);
	}
	.track {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-s) var(--space-lg);
		margin: var(--space-md) 0 0;
		padding-inline: var(--space-md);
		list-style: none;
		max-width: none;
	}
	.track li {
		margin: 0;
		white-space: nowrap;
		font-size: var(--font-size-lg);
		line-height: var(--line-height-lg);
		font-weight: var(--font-weight-medium);
		color: var(--text-muted);
	}

	/* ── sections ─────────────────────────────────────────────────────── */
	.block {
		margin-top: calc(var(--space-xl) + var(--space-lg));
	}
	.head {
		max-width: 42rem;
		margin: 0 auto var(--space-lg);
		text-align: center;
	}
	.head .eyebrow,
	.finale .eyebrow {
		margin-inline: auto;
	}
	.head p:not(.eyebrow) {
		margin: var(--space-md) auto 0;
	}
	/* the Card component's accent icon tile */
	.ico {
		display: inline-grid;
		place-items: center;
		width: var(--control-lg);
		height: var(--control-lg);
		margin-bottom: var(--space-md);
		border-radius: var(--primary);
		background: var(--accent-subtle);
		color: var(--accent-text);
	}
	.more {
		margin-top: var(--space-md);
		font-size: var(--font-size-md);
	}

	/* the six questions */
	.asks {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-s);
		margin: 0;
		padding: 0;
		list-style: none;
		max-width: none;
	}
	.asks li {
		position: relative;
		margin: 0;
	}
	.num {
		position: absolute;
		top: var(--space-md);
		right: var(--space-md);
		font-family: var(--font-mono);
		font-size: var(--font-size-s);
		font-variant-numeric: tabular-nums;
		color: var(--text-muted);
	}
	@media (max-width: 1100px) {
		.asks {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
	@media (max-width: 900px) {
		.asks {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 520px) {
		.asks {
			grid-template-columns: 1fr;
		}
	}

	/* the bento */
	.bento {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		grid-auto-flow: dense;
		gap: var(--space-s);
	}
	.tile {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		min-height: 13.5rem;
		padding: calc(var(--space-md) + var(--space-xs));
	}
	.tile.wide {
		grid-column: span 2;
	}
	/* the tile with a picture: text on the left, the launcher bleeding off
	   the bottom-right corner */
	.pic {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
		gap: var(--space-md);
		padding: 0 0 0 calc(var(--space-md) + var(--space-xs));
		overflow: hidden;
	}
	.pic .txt {
		padding-block: calc(var(--space-md) + var(--space-xs));
	}
	.pic picture {
		align-self: end;
		margin-top: var(--space-md);
	}
	.pic img {
		display: block;
		width: 100%;
		height: auto;
		border-top-left-radius: var(--rounded);
		border: var(--border-width-1) solid var(--border-subtle);
		border-width: var(--border-width-1) 0 0 var(--border-width-1);
	}
	.go {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		margin-top: auto;
		padding-top: var(--space-md);
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
		font-weight: var(--font-weight-medium);
		color: var(--accent-text);
	}
	.ramp {
		display: flex;
		width: 100%;
		height: var(--space-md);
		margin-top: var(--space-s);
		border-radius: var(--slight);
		overflow: hidden;
		border: var(--border-width-1) solid var(--border-subtle);
	}
	.ramp + .ramp {
		margin-top: var(--space-xs);
	}
	.ramp span {
		flex: 1;
	}
	@media (max-width: 860px) {
		.bento {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 560px) {
		.bento {
			grid-template-columns: 1fr;
		}
		.tile.wide {
			grid-column: auto;
		}
		.tile {
			min-height: 0;
		}
		.pic {
			grid-template-columns: 1fr;
			gap: 0;
			padding-bottom: 0;
		}
		.pic .txt {
			padding: calc(var(--space-md) + var(--space-xs)) calc(var(--space-md) + var(--space-xs)) 0 0;
		}
	}

	/* the comparison — the Table component */
	.scroll {
		overflow-x: auto;
		border-radius: var(--rounded);
	}
	.versus {
		width: 100%;
		min-width: 34rem;
		border-collapse: separate;
		border-spacing: 0;
		background: var(--surface-raised);
		border: var(--border-width-1) solid var(--border-subtle);
		border-radius: var(--rounded);
		overflow: hidden;
		text-align: left;
		font-size: var(--font-size-md);
		line-height: var(--line-height-md);
	}
	.versus th,
	.versus td {
		padding: calc(var(--space-s) + var(--space-xs)) var(--space-md);
		vertical-align: top;
	}
	.versus tbody tr > * {
		border-top: var(--border-width-1) solid var(--border-subtle);
	}
	.versus thead th {
		font-size: var(--font-size-xs);
		line-height: var(--line-height-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--text-muted);
		background: var(--surface-base);
	}
	.versus thead :global(.logo) {
		display: inline-block;
		vertical-align: -3px;
		margin-right: var(--space-xs);
	}
	.versus tbody th {
		width: 40%;
		font-weight: var(--font-weight-regular);
		color: var(--text-muted);
	}
	.versus td {
		color: var(--text-primary);
		/* the answer column: the side of the table ewe is on */
		background: var(--accent-subtle);
	}
	/* Icon is a block by default (it lives in flex rows); inline in a cell */
	.versus td :global(.icon) {
		display: inline-block;
		color: var(--accent-text);
		margin-right: var(--space-s);
		vertical-align: -2px;
	}

	/* the closing panel: the wallpapers' own glow, which is a slight one */
	.finale {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		padding: calc(2 * var(--space-lg)) var(--space-md);
		border-radius: var(--rounded);
		background: var(--surface-raised) var(--gradient-glow);
		border: var(--border-width-1) solid var(--border-subtle);
		text-align: center;
	}
	.watermark {
		position: absolute;
		right: 4%;
		bottom: 8%;
		z-index: -1;
		opacity: 0.06;
	}
	@media (max-width: 720px) {
		.watermark {
			display: none;
		}
	}
	.finale p:not(.eyebrow) {
		margin: var(--space-md) auto 0;
		max-width: 38rem;
	}
	.finale .btns {
		margin-top: var(--space-lg);
	}
</style>
