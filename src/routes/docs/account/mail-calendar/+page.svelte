<script>
	import Code from '$lib/docs/Code.svelte';
	import Callout from '$lib/docs/Callout.svelte';
	import PageNav from '$lib/docs/PageNav.svelte';
</script>

<svelte:head>
	<title>Mail and calendar — ewe docs</title>
	<meta
		name="description"
		content="Your calendars are in Calendar, from Nextcloud, Google or this computer; your mail is in Mail, from Gmail or any IMAP and SMTP mailbox."
	/>
</svelte:head>

<p class="eyebrow">Your account</p>
<h1>Mail and calendar.</h1>
<p class="lede">
	Two apps on the desktop, open standards behind them. Your Nextcloud and your mailbox need no
	application registration and nobody’s permission. Google is optional, with a client of your own.
</p>

<section>
	<h2>Calendar</h2>
	<p>
		From ewe 0.63, <a href="/docs/apps/calendar/">Calendar</a> comes with the desktop. It reads and
		changes your Nextcloud calendars, your Google calendars (with
		<a href="/docs/account/google/">your own client</a>) and calendars on this computer. The bar,
		Quick settings and the reminders all get their events from it.
	</p>
	<p>
		Nextcloud uses the account you are already signed in to, over plain CalDAV, with the same app
		password. No extra scope and no vendor interface.
	</p>
	<Code code={'ewe-calendar --agenda --days 7'} />
	<p>
		On a machine without Calendar, the widget reads upcoming events with
		<a href="/docs/cli/ewe-caldav/">ewe-caldav</a>, and from Google if you connected it.
	</p>
</section>

<section>
	<h2>Mail</h2>
	<p>
		Mail is <em>not</em> tied to your ewe account. <a href="/docs/apps/mail/">Mail</a> shows Gmail
		and any other mailbox, as many as you like, in one inbox. The other mailbox can be the one your
		Nextcloud provider gives you, one you host, or a work account. You add them in
		<a href="/docs/cli/ewe-sync/">Sync</a>:
	</p>
	<dl class="rows">
		<div class="row"><dt>Mail</dt><dd>Type the address and the password. ewe finds the servers, and tests incoming and outgoing mail before it saves anything.</dd></div>
		<div class="row"><dt>Google</dt><dd>For Gmail, with <a href="/docs/account/google/">your own OAuth client</a>.</dd></div>
	</dl>
	<p>
		The password goes into the system keyring once. The account itself — address, servers, user
		names — is recorded in the one file, so it follows you to your next machine while the password
		does not.
	</p>
	<p>
		The envelope in the bar with the unread count, the Inbox page in Quick settings and a note for
		each new message are the <a href="/docs/plugins/built-in/">Mail plugin</a>. It reads everything
		from Mail, and a note opens its message there. Notifications are its own <code>notify</code>
		setting: Komble → Plugins → Mail, the bell on the Inbox page, or
		<code>ewe-plugin set ewe.mail notify false</code>.
	</p>
	<Code code={'ewe-mail accounts'} />
	<p><a href="/docs/cli/ewe-mail/">The ewe-mail reference →</a></p>
	<Callout>
		<p>
			Mail and the Mail plugin come with ewe from 0.51. Coming from 0.50, Gmail needs one
			reconnect in Sync before it can send. <a href="/docs/account/google/">Why →</a>
		</p>
	</Callout>
</section>

<section>
	<h2>See also</h2>
	<ul>
		<li><a href="/docs/account/nextcloud/">Nextcloud account</a> — the credential both share.</li>
		<li><a href="/docs/apps/mail/">Mail</a> — the app.</li>
		<li><a href="/docs/apps/calendar/">Calendar</a> — the app.</li>
		<li><a href="/docs/one-file/schema/">Schema reference</a> — where the mail accounts are recorded.</li>
	</ul>
</section>

<PageNav />
