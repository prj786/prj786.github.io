<script>
	import { ISSUES } from '$lib/nav.js';
	const UPDATED = '1 January 2027';
</script>

<svelte:head>
	<title>Privacy policy — ewe</title>
	<meta
		name="description"
		content="The privacy policy for ewe, the Arch-based operating system, and for this website. ewe runs no servers and collects nothing; it talks only to the Nextcloud server you choose, and to Google only if you configure your own client."
	/>
</svelte:head>

<div class="wrap page prose">
	<p class="eyebrow">Legal</p>
	<h1>Privacy policy</h1>
	<p class="muted">Last updated: {UPDATED}</p>

	<p class="lede">
		<strong>ewe has no servers and collects nothing.</strong> Everything ewe does with your data happens
		on your own computer — during installation and afterwards. If you sign in to a cloud account,
		that data moves directly between your computer and <strong>the server you chose</strong> — never
		through us.
	</p>

	<section>
		<h2>What this policy covers</h2>
		<p>
			This policy applies to <strong>ewe</strong>, a free and open-source, Arch-based operating system,
			and to everything shipped with it: the installer, the ewe desktop and its shell, the
			<strong>Komble</strong> software manager, the <strong>Settings</strong> app, <strong>Cast</strong> (the casting
			daemon), the <a href="/docs/cli/ewe-conf/"><code>ewe-conf</code></a> configuration tool and the <a href="/docs/cli/ewe-auth/"><code>ewe-auth</code></a> sign-in
			broker. It also covers this website, <strong>prj786.github.io</strong>.
		</p>
		<p>
			ewe is published by the ewe project (an individual open-source developer), and is licensed under
			the GPL-2.0. There is no company, no account system and no backend service behind it. Installing
			ewe does not create an account with anyone.
		</p>
	</section>

	<section>
		<h2>Data ewe handles on your computer</h2>
		<p>
			Like any operating system, ewe reads and writes things on your machine to work: the details you
			give the installer (your name, username, computer name and password, which are written into the
			installed system and nowhere else), your configuration file
			(<code>~/.config/ewe/ewe.conf</code>), your wallpaper and theme choices, your clipboard history,
			notifications delivered by your applications, your list of installed packages, and the Wi-Fi,
			Bluetooth and audio state your system already exposes.
		</p>
		<p>
			<strong>None of it is transmitted anywhere.</strong> It stays in your home directory and your
			system's own services. Uninstalling ewe or deleting those files removes it.
		</p>
	</section>

	<section>
		<h2>Your Nextcloud account (optional)</h2>
		<p>
			Signing in is optional. Until you do, ewe talks to no server at all. When you sign in, you
			choose the server — one you run, or a hosted provider — and ewe uses Nextcloud's own browser
			login: your server's page authenticates you, and ewe receives an <em>app password</em> scoped
			to your account. ewe never sees or stores your real password. With that account ewe does
			these three things, plus what Safe stores there if you ask it to (below):
		</p>
		<dl class="rows">
			<div class="row">
				<dt>Settings sync</dt>
				<dd>
					Your <code>ewe.conf</code> file is uploaded to a folder named <code>ewe</code> in your
					account's files, and read back when you ask for a restore. By design it contains no
					passwords, tokens or keys.
				</dd>
			</div>
			<div class="row">
				<dt>Calendar</dt>
				<dd>
					Calendar, which comes with ewe from 0.63, reads your events over CalDAV and writes the ones
					you add, change or delete. Your bar, Quick settings and local reminders show them. It never
					mails anybody, and nothing an event says is run or fetched.
				</dd>
			</div>
			<div class="row">
				<dt>Files</dt>
				<dd>
					Your account's files are mounted as a folder on your machine for the file manager, if you
					enable it.
				</dd>
			</div>
		</dl>
		<p>
			<strong>Mail</strong>, if you add an account, is handled by Mail on your computer. It talks
			over IMAP and SMTP to your own mail server, to read your messages and to send the ones you
			write. Pictures from the web in a message are blocked until you allow them. The Mail plugin
			shows the count and the notes from what Mail already has. All of this data
			flows <strong>directly between your computer and your server</strong>. It is never sent to,
			stored by, proxied through, or visible to the ewe project.
		</p>
	</section>

	<section>
		<h2>Safe, Web and Shaun</h2>
		<dl class="rows">
			<div class="row">
				<dt>Safe</dt>
				<dd>
					Your safe is encrypted on your computer with your master password before it is stored —
					in your Nextcloud if you choose it, so your server only ever holds a locked file. Nobody
					else, the ewe project included, can open it.
				</dd>
			</div>
			<div class="row">
				<dt>Web</dt>
				<dd>
					Your bookmarks, history and open tabs stay on your computer; Web does not sync them.
					It sends nothing to Mozilla on its own — no usage data, no studies — and Google Safe
					Browsing is off. If a site asks for your location and you allow it, the location comes
					from BeaconDB, an open location service. If you used the old ewe Browser's
					<em>Sync with Nextcloud</em>, what it saved stays in your account, in the
					<code>ewe/browser</code> folder, until you delete it.
				</dd>
			</div>
			<div class="row">
				<dt>Shaun</dt>
				<dd>
					Shaun works on your computer. Only if you pick an AI to answer your questions does it send
					that AI your question, a short note about your computer — the ewe version, battery,
					volume — what you asked Shaun to remember and any of your own notes that fit the question;
					never a password or a key. You choose the provider: your own Claude Code, Codex
					or OpenCode login, an API key, a model on your own machine, or your own server. That
					provider's privacy policy then applies.
				</dd>
			</div>
		</dl>
		<p>None of this is sent to, stored by, or visible to the ewe project.</p>
	</section>

	<section>
		<h2>Connecting a Google account (optional, your own client)</h2>
		<p>
			ewe ships no Google client. Google functionality exists only if you register your own OAuth
			client with Google and place its file at <code>~/.config/ewe/oauth-client.json</code>; until
			then no Google functionality appears anywhere in ewe, and settings sync never uses Google. If
			you do configure one, ewe requests these scopes and uses them for exactly these purposes:
		</p>
		<dl class="rows">
			<div class="row">
				<dt><code>openid email profile</code></dt>
				<dd>
					Your name, email address and profile picture — shown in Sync on your computer so you can see
					which account is connected.
				</dd>
			</div>
			<div class="row">
				<dt><code>calendar.readonly</code></dt>
				<dd>
					The list of your Google calendars and their events, shown on your own computer.
				</dd>
			</div>
			<div class="row">
				<dt><code>calendar.events</code></dt>
				<dd>
					So that Calendar can add, change and delete the events you ask it to (from ewe 0.63). It
					sends no invitations or updates to guests. A connection made before this permission stays
					read only until you reconnect Google once in Sync.
				</dd>
			</div>
			<div class="row">
				<dt><code>gmail.modify</code></dt>
				<dd>
					Your Gmail, in Mail on your own computer: reading, replying, writing, archiving,
					starring and deleting, and the count and notes in the bar. It lets ewe read, label, archive,
					send and move mail to the Trash. It does not let ewe delete mail for good. Before ewe 0.51
					this was <code>gmail.readonly</code>; reconnect Google once in Sync to change it.
				</dd>
			</div>
			<div class="row">
				<dt><code>drive.readonly</code> (optional)</dt>
				<dd>
					Requested only if you enable the “Google Drive” folder, which mounts your Drive files
					locally for browsing in the file manager.
				</dd>
			</div>
		</dl>
		<p>
			All of this data flows <strong>directly between your computer and Google</strong>. It is never
			sent to, stored by, proxied through, or visible to the ewe project. It is never sold, never
			shared with third parties, never used for advertising, and never used to train any AI or machine
			learning model. It is not used for any purpose other than providing the features listed above,
			on your own screen.
		</p>
	</section>

	<section>
		<h2>Limited Use</h2>
		<p class="limited">
			ewe's use and transfer of information received from Google APIs to any other app will adhere to
			the
			<a href="https://developers.google.com/terms/api-services-user-data-policy"
				>Google API Services User Data Policy</a
			>, including the Limited Use requirements.
		</p>
	</section>

	<section>
		<h2>What is stored, and where</h2>
		<dl class="rows">
			<div class="row">
				<dt>Sign-in credentials</dt>
				<dd>
					Your Nextcloud app password, any IMAP password, and — if you configured one — your Google
					refresh token are stored only in your computer's encrypted system keyring (gnome-keyring,
					via the Secret Service API). They are never written to a file, never transmitted to us,
					and never included in anything that syncs.
				</dd>
			</div>
			<div class="row">
				<dt>Your settings file</dt>
				<dd>
					If you switch sync on, <code>ewe.conf</code> is uploaded to the <code>ewe</code> folder in
					your own Nextcloud account. By design it contains no passwords, tokens or keys — it may name
					a server and a login name, never a credential.
				</dd>
			</div>
			<div class="row">
				<dt>Local caches</dt>
				<dd>
					Calendar events and your mail are cached on your machine (events in
					<code>~/.cache/ewe-calendar/calendar.sqlite</code>, mail in <code>~/.cache/ewe-mail/mail.sqlite</code>) so the desktop works offline.
					Signing out deletes them. Calendar changes not sent yet wait in
					<code>~/.local/state/ewe-calendar/queue.sqlite</code>, and calendars that live only on this
					computer are your own files in <code>~/.local/share/ewe-calendar/</code>.
				</dd>
			</div>
			<div class="row">
				<dt>OAuth client details</dt>
				<dd>
					ewe ships no OAuth client. If you use Google, the client is one you registered yourself; its
					file stays on your machine and identifies your registration — not you, and not us.
				</dd>
			</div>
		</dl>
	</section>

	<section>
		<h2>Revoking access and deleting your data</h2>
		<ul>
			<li>
				<strong>Sign out</strong> in Sync → Account. This revokes the app password on your
				Nextcloud server and clears the keyring entry and every local cache. You can also revoke
				“ewe (your computer)” from your account's <em>Security</em> page at any time.
			</li>
			<li>
				<strong>Delete the synced file</strong> by turning sync off and deleting the
				<code>ewe</code> folder in your account's files. It is your server; we cannot see or reach it.
			</li>
			<li>
				If you configured a Google client: sign out of the Google card (revokes the token at Google),
				or revoke it from
				<a href="https://myaccount.google.com/permissions">your Google account permissions</a>.
			</li>
			<li>
				<strong>Remove it entirely</strong> by deleting <code>~/.config/ewe</code> to clear your local
				configuration, or by reinstalling over the disk. Nothing survives elsewhere, because nothing
				was sent elsewhere.
			</li>
		</ul>
	</section>

	<section>
		<h2>What the ewe project receives</h2>
		<p>
			Nothing. There is no telemetry, no analytics, no crash reporting, no update ping, and no account
			of ours to hold anything. Two things do involve someone else's servers, and you should know about
			both:
		</p>
		<ul>
			<li>
				<strong>The ISO, packages and updates</strong> come from GitHub's infrastructure and Arch's
				package mirrors, which see your IP address like any download does — during installation and
				every time you update. GitHub's handling is covered by
				<a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
					>GitHub's privacy statement</a
				>.
			</li>
			<li>
				<strong>Automatic timezone detection</strong> — in the installer and on the running system —
				asks geolocation services where your public IP is, so it can suggest your time zone. It sends
				nothing else, you are shown what was chosen, and you can change or disable it.
			</li>
		</ul>
	</section>

	<section>
		<h2>This website</h2>
		<p>
			This site sets <strong>no cookies</strong>, runs <strong>no analytics</strong>, and makes
			<strong>no third-party requests</strong> — the fonts are served from this domain rather than from
			a font CDN. It is static HTML hosted on GitHub Pages, so GitHub's servers process your IP address
			in order to deliver the page; see GitHub's privacy statement above.
		</p>
	</section>

	<section>
		<h2>Children</h2>
		<p>
			ewe is a general-purpose operating system and is not directed at children under 13.
			We do not knowingly collect personal information from anyone — including children — because we do
			not collect personal information at all.
		</p>
	</section>

	<section>
		<h2>Changes to this policy</h2>
		<p>
			If this policy changes, the date at the top changes with it and the revision is visible in this
			site's public git history. Material changes to what ewe accesses will also appear in the release
			notes.
		</p>
	</section>

	<section>
		<h2>Contact</h2>
		<p>
			Questions about privacy, or a request about data: open an issue at
			<a href={ISSUES}>github.com/prj786/ewe-os/issues</a>. Security matters should go privately
			through the repository's Security tab.
		</p>
	</section>
</div>

<style>
	.prose section {
		margin-top: var(--space-lg);
	}
	.prose h2 {
		font-size: var(--font-size-xl);
		line-height: var(--line-height-xl);
	}
	.prose .lede {
		margin-top: var(--space-md);
	}
	.limited {
		background: var(--surface-raised);
		border: var(--border-width-1) solid var(--border-subtle);
		border-radius: var(--rounded);
		padding: var(--space-md);
		max-width: none;
	}
</style>
