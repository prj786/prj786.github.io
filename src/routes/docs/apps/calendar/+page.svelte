<script>
	import Callout from '$lib/docs/Callout.svelte';
	import Code from '$lib/docs/Code.svelte';
	import PageNav from '$lib/docs/PageNav.svelte';
	import Shot from '$lib/Shot.svelte';
</script>

<svelte:head>
	<title>Calendar — ewe docs</title>
	<meta
		name="description"
		content="Calendar, ewe's own calendar app: Nextcloud, Google and calendars on this computer in one window. Day, week, month and agenda, drag to move, repeating events, Undo, offline changes and .ics files. It never mails anybody."
	/>
</svelte:head>

<p class="eyebrow">Apps</p>
<h1>Calendar.</h1>
<p class="lede">
	Calendar is your days on the ewe desktop. Your Nextcloud calendars, your Google calendars and
	calendars that live on this computer, in one window. Read, add, change and delete events, with or
	without a connection. It comes with ewe from 0.63.
</p>

<Shot
	src="/img/calendar-week"
	w={1280}
	h={820}
	alt="Calendar in its dark look: a month navigator and the list of calendars on the left, a week of events in the middle, and the details of one event on the right. The people and events are made up."
	caption="A week. The people and the events in these pictures are made up."
/>

<section>
	<h2>Add your calendars</h2>
	<p>
		Calendar never asks for a password itself. Accounts live in <a href="/docs/cli/ewe-sync/">Sync</a>,
		and their calendars show up here.
	</p>
	<dl class="rows">
		<div class="row"><dt>Nextcloud</dt><dd>This is your ewe account. Sign in once in Sync and its calendars are here. <a href="/docs/account/nextcloud/">Nextcloud account →</a></dd></div>
		<div class="row"><dt>Google</dt><dd>You bring your own Google client, because ewe ships none. Turn on the <em>Google Calendar API</em> in your Google Cloud project, then connect in Sync → <em>Google</em>. <a href="/docs/account/google/#steps">Google, step by step →</a></dd></div>
		<div class="row"><dt>On this computer</dt><dd>A calendar with no account at all, kept as plain <code>.ics</code> files. The first event you add with no account makes one, called <em>Personal</em>.</dd></div>
	</dl>
	<Callout type="warning" title="Connected Google before Calendar?">
		<p>
			Adding and changing Google events needs a new permission,
			<code>calendar.events</code>. Reconnect once: open Sync, choose <em>Google</em>, and connect again.
			Until then your Google calendars are read only, and Calendar says so.
		</p>
	</Callout>
	<p>
		Switch a calendar off with its check box in the list on the left. Calendar syncs by itself, so
		there is no sync button.
	</p>
</section>

<section>
	<h2>Look at your days</h2>
	<dl class="rows">
		<div class="row"><dt>Day, week, month, agenda</dt><dd>Pick one at the top, or press <kbd>1</kbd> to <kbd>4</kbd>. The agenda lists what comes next, 30 days from today.</dd></div>
		<div class="row"><dt>Move around</dt><dd><kbd>T</kbd> goes to today. <kbd>←</kbd> and <kbd>→</kbd> go back and forward.</dd></div>
		<div class="row"><dt>Panes</dt><dd><kbd>[</kbd> shows or hides the calendar list, <kbd>]</kbd> the details.</dd></div>
		<div class="row"><dt>Search</dt><dd><kbd>/</kbd> or <kbd>Ctrl</kbd>+<kbd>F</kbd>.</dd></div>
		<div class="row"><dt>The selected event</dt><dd><kbd>E</kbd> edits it, <kbd>Delete</kbd> deletes it.</dd></div>
		<div class="row"><dt>New event</dt><dd><kbd>N</kbd></dd></div>
		<div class="row"><dt>Back out</dt><dd><kbd>Esc</kbd> closes what is open, one thing at a time.</dd></div>
	</dl>
	<Shot
	src="/img/calendar-month"
	w={1280}
	h={820}
	alt="Calendar in its light look, showing January as a month grid with events in each day, and one event’s details on the right."
	caption="A month, in the light look."
/>
	<Shot
	src="/img/calendar-agenda"
	w={1280}
	h={820}
	alt="Calendar showing the agenda: events listed day by day, each with its time, place and calendar."
	caption="The agenda: what comes next, day by day."
/>
</section>

<section>
	<h2>Make and change events</h2>
	<p>
		An event has a title, a start and an end or a whole day, a calendar, a repeat, a place or call
		link, a reminder and notes.
	</p>
	<dl class="rows">
		<div class="row"><dt>Drag to make</dt><dd>Drag over free time, and you get a new event that long.</dd></div>
		<div class="row"><dt>Drag to move</dt><dd>Drag an event to another time or day. It moves in steps of 15 minutes. Press <kbd>Esc</kbd> while you drag to put it back.</dd></div>
		<div class="row"><dt>Drag to lengthen</dt><dd>Drag the lower edge of an event.</dd></div>
		<div class="row"><dt>Repeat</dt><dd>Never, daily, weekly, monthly or yearly. A more complex rule made elsewhere shows as <em>Custom</em> and is kept.</dd></div>
		<div class="row"><dt>One of a series</dt><dd>When you change, move or delete a repeating event, Calendar asks: <em>This event</em> or <em>All events</em>.</dd></div>
		<div class="row"><dt>Undo</dt><dd>A message with <em>Undo</em> stays for 8 seconds. A changed repeat rule has no Undo, because it changes the whole series.</dd></div>
		<div class="row"><dt>Read only</dt><dd>If an event cannot be changed, the details say why: the calendar is read only, someone else organizes it, or Google needs a reconnect.</dd></div>
	</dl>
	<Shot
	src="/img/calendar-dialog"
	w={1280}
	h={820}
	alt="The New event dialog over the week view, with fields for title, start and end, calendar, repeat, location, reminder and notes."
	caption="A new event."
/>
</section>

<section>
	<h2>On the desktop</h2>
	<p>
		With Calendar installed, it is the one source of the desktop’s calendar. The bar, the Calendar
		page in Quick settings and the reminders all ask it.
	</p>
	<dl class="rows">
		<div class="row"><dt><kbd>Super</kbd>+<kbd>C</kbd></dt><dd>Opens Calendar.</dd></div>
		<div class="row"><dt>Quick settings</dt><dd>The Calendar page lists what is coming. Click an event or a day to open it in Calendar. The top of the page has <em>New event</em> and <em>Open Calendar</em>.</dd></div>
		<div class="row"><dt>Reminders</dt><dd>Click one to open its event. New timed events get a reminder 15 minutes before, unless you set another in Calendar’s Settings.</dd></div>
		<div class="row"><dt>Freshness</dt><dd>The desktop asks every 15 minutes, after the computer wakes and when you change something in Calendar.</dd></div>
	</dl>
</section>

<section>
	<h2>Offline</h2>
	<p>
		Without a connection, Calendar shows the events from the last sync. You can still add, change and
		delete. Your changes wait in a queue and go out when you are back online, even if the window is
		closed, because the desktop’s regular refresh sends them.
	</p>
	<p>
		If the same event was changed somewhere else in the meantime, the server’s version wins and
		Calendar tells you. A change the server refuses is dropped, and you are told once.
	</p>
</section>

<section>
	<h2>.ics files</h2>
	<p>
		Calendar opens <code>.ics</code> files and invitations. It asks which calendar to add their events
		to, and adds nothing until you say so.
	</p>
	<Code code={'ewe-calendar invitation.ics'} />
</section>

<section>
	<h2>Settings</h2>
	<p>
		Calendar’s own Settings writes these to <code>ewe.conf</code>, under
		<code>[apps.ewe-calendar]</code>, so they follow you. No event and no password is ever in that
		file. <a href="/docs/one-file/schema/#apps-ewe-calendar">Schema →</a>
	</p>
	<dl class="rows">
		<div class="row"><dt>Start week on</dt><dd>Monday, Saturday or Sunday. Follows your region by default.</dd></div>
		<div class="row"><dt>Time format</dt><dd>24-hour or 12-hour. Follows your region by default.</dd></div>
		<div class="row"><dt>Show week numbers</dt><dd>On by default.</dd></div>
		<div class="row"><dt>Shade outside working hours</dt><dd>A soft tint before 09:00, after 18:00 and on weekends. On by default.</dd></div>
		<div class="row"><dt>Default calendar</dt><dd>Where a new event goes. By default, the first calendar you can write to.</dd></div>
		<div class="row"><dt>Default reminder</dt><dd>15 minutes before by default, or none. All-day events start without one.</dd></div>
	</dl>
</section>

<section>
	<h2>Command line</h2>
	<Code
		code={`ewe-calendar                              # the window; a second launch focuses it
ewe-calendar --new 2027-01-04T15:00       # a new event
ewe-calendar --date 2027-01-04            # that day
ewe-calendar --open <event id>            # that event
ewe-calendar invitation.ics               # add a file's events
ewe-calendar --agenda [--days N] [--cached]  # what is coming, one JSON line
ewe-calendar --status                     # accounts and calendars, one JSON line
ewe-calendar --version`}
		copyable={false}
	/>
	<p>
		<code>--agenda</code> looks 14 days ahead by default, up to 62. It syncs first, unless you add
		<code>--cached</code>. For scripts, the desktop has
		<code>qs ipc call agenda refresh</code> and <code>qs ipc call agenda status</code>.
	</p>
</section>

<section>
	<h2>Privacy</h2>
	<dl class="rows">
		<div class="row"><dt>No mail to anybody</dt><dd>Calendar never mails anybody. It does not invite people and does not answer invitations. Guests are shown, and their organizer manages them.</dd></div>
		<div class="row"><dt>Nothing is fetched</dt><dd>An event is somebody else’s text. Nothing in it is run or fetched, and it is never shown as a web page. A link opens only when you click it.</dd></div>
		<div class="row"><dt>Where your data goes</dt><dd>Between this computer and your own Nextcloud or Google, over HTTPS. Nothing goes to the ewe project. <a href="/privacy/">Privacy →</a></dd></div>
	</dl>
</section>

<section>
	<h2>Where it keeps things</h2>
	<dl class="rows">
		<div class="row"><dt>A copy of your events</dt><dd><code>~/.cache/ewe-calendar/calendar.sqlite</code>. It is only a cache, and you can delete it.</dd></div>
		<div class="row"><dt>Changes not sent yet</dt><dd><code>~/.local/state/ewe-calendar/queue.sqlite</code>. Do not delete it: your unsent changes are in it.</dd></div>
		<div class="row"><dt>Calendars on this computer</dt><dd><code>.ics</code> files in <code>~/.local/share/ewe-calendar/</code>. They are your data, not a cache.</dd></div>
		<div class="row"><dt>A lock</dt><dd>In <code>$XDG_RUNTIME_DIR/ewe-calendar/</code>, so that only one sync runs at a time.</dd></div>
		<div class="row"><dt>Passwords</dt><dd>None of its own. It asks Sync’s account tools for a credential when it needs one.</dd></div>
	</dl>
	<p class="muted">
		Calendar’s source is <a href="https://github.com/prj786/ewe-calendar">github.com/prj786/ewe-calendar</a>,
		GPL-3.0-or-later.
	</p>
</section>

<section>
	<h2>What it does not do</h2>
	<ul>
		<li>Invite people or answer invitations.</li>
		<li>Tasks.</li>
		<li>“This and all following” events of a series.</li>
		<li>Subscribe to a web calendar, show several time zones side by side, or print.</li>
	</ul>
</section>

<PageNav />

<style>
	:global(figure.shot.shot) {
		margin: var(--space-xl) 0;
	}
</style>
