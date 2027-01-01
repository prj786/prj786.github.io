<script>
	import Code from '$lib/docs/Code.svelte';
	import Callout from '$lib/docs/Callout.svelte';
	import PageNav from '$lib/docs/PageNav.svelte';
</script>

<svelte:head>
	<title>Google (optional) — ewe docs</title>
	<meta
		name="description"
		content="ewe ships no Google client. Supply your own OAuth client and a Google page appears in Sync, adding Gmail to Mail, Google Calendar to Calendar and a Drive folder — never settings sync."
	/>
</svelte:head>

<p class="eyebrow">Your account</p>
<h1>Google, if you want it.</h1>
<p class="lede">
	ewe ships <strong>no Google client</strong>. Nothing here contacts Google until you supply your
	own, and the desktop is complete without it.
</p>

<section>
	<h2>Why it works this way</h2>
	<p>
		A shipped client would mean a verification process, a review of the project's use of restricted
		data, and a console account that everything depends on. It would also mean every ewe user
		signing in through the project's identity rather than their own.
	</p>
	<p>
		Making it optional removes all of that. Your account, your client, your consent screen — and for
		everyone who does not want Google at all, nothing to turn off.
	</p>
	<Callout type="warning" title="Google is never the account">
		<p>
			Settings sync and your files come from
			<a href="/docs/account/nextcloud/">your Nextcloud</a>. The Google client adds Gmail
			in Mail, Google Calendar in Calendar and a Drive folder on top, and nothing else.
		</p>
	</Callout>
</section>

<section>
	<h2 id="steps">Turning it on, step by step</h2>
	<ol>
		<li>In the <a href="https://console.cloud.google.com/">Google Cloud console</a>, make a project of your own.</li>
		<li>
			Under <em>APIs &amp; Services</em>, enable the APIs you will use: <strong>Google Calendar
			API</strong> for Calendar, <strong>Gmail API</strong> for Mail and <strong>Google Drive
			API</strong> for the Drive folder.
		</li>
		<li>Set up the consent screen, then create an OAuth client of type <em>Desktop app</em> and download its file.</li>
		<li>Save the file as <code>~/.config/ewe/oauth-client.json</code>.</li>
		<li>
			Open <a href="/docs/cli/ewe-sync/">Sync</a> → <em>Google</em>. It says whether the file parses,
			and connects the account. Google warns that the app is unverified, because the client is yours.
			Click through it once.
		</li>
	</ol>
	<p>From a terminal, the last two steps are:</p>
	<Code
		code={`cp ~/Downloads/client_secret_*.json ~/.config/ewe/oauth-client.json
ewe-auth status          # configured, and signed out
ewe-auth login           # one consent screen
ewe-drive setup          # optional: Drive at ~/Google Drive`}
	/>
</section>

<section>
	<h2>What it adds</h2>
	<dl class="rows">
		<div class="row"><dt>Gmail in Mail</dt><dd>Read, reply, write, archive, delete, star and search, next to your other mailboxes. <a href="/docs/apps/mail/">Mail →</a></dd></div>
		<div class="row"><dt>Gmail in the bar</dt><dd>The envelope, the Inbox page and the notes are the Mail plugin, which reads them from Mail.</dd></div>
		<div class="row"><dt>Google Calendar</dt><dd>Read, add, change and delete events in Calendar, from ewe 0.63. <a href="/docs/apps/calendar/">Calendar →</a></dd></div>
		<div class="row"><dt>Drive as a folder</dt><dd>Mounted at <code>~/Google Drive</code>. <a href="/docs/cli/ewe-drive/">More →</a></dd></div>
	</dl>
	<p>
		One consent screen and one sign-out cover both: the broker holds the refresh token in the
		keyring and hands short-lived access tokens to whatever needs one.
	</p>
</section>

<section>
	<h2>Reconnect once for Calendar</h2>
	<p>
		Calendar comes with ewe 0.63 and needs the <code>calendar.events</code> permission to add and
		change events. An account connected before then can only be read. Open Sync, choose
		<em>Google</em>, and connect again. Until you do, your Google calendars are read only and Calendar
		says so. Also check that the Google Calendar API is enabled in your project.
	</p>
	<p><code>ewe-auth status</code> shows where you stand: <code>calendar</code> is <code>none</code>, <code>read</code> or <code>full</code>.</p>
</section>

<section>
	<h2>Coming from ewe 0.50</h2>
	<p>
		Mail comes with ewe 0.51 and needs the <code>gmail.modify</code> permission. It lets ewe read,
		label, archive, delete and send your Gmail, and nothing more. Version 0.50 asked only to read, so
		an account connected then stays read-only: Mail shows your mail, and the Mail plugin offers
		<em>Reconnect Google</em>, but you cannot send.
	</p>
	<p>
		To fix it once: open Sync, choose <em>Google</em>, then <em>Disconnect</em> and <em>Connect</em>.
		The consent screen asks again, this time with the new permission.
	</p>
</section>

<section>
	<h2>See also</h2>
	<ul>
		<li><a href="/docs/apps/mail/">Mail</a> — your Gmail, and any other mailbox.</li>
		<li><a href="/docs/apps/calendar/">Calendar</a> — your Google calendars, and the others.</li>
		<li><a href="/docs/cli/ewe-auth/">ewe-auth</a> — every verb and error.</li>
		<li><a href="/docs/cli/ewe-drive/">ewe-drive</a> — the Drive folder.</li>
		<li><a href="/privacy/">Privacy</a> — what is sent, and to whom.</li>
	</ul>
</section>

<PageNav />
