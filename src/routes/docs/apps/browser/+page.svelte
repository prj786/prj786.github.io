<script>
	import Callout from '$lib/docs/Callout.svelte';
	import PageNav from '$lib/docs/PageNav.svelte';
</script>

<svelte:head>
	<title>ewe Web — ewe docs</title>
	<meta
		name="description"
		content="ewe Web, ewe's web browser: Firefox's engine in an ewe window. Tabs in a sidebar, workspaces, split view, Peek, a home page, downloads in the dock, logins from ewe Safe, and browsing from your other computer."
	/>
</svelte:head>

<p class="eyebrow">Apps</p>
<h1>ewe Web.</h1>
<p class="lede">
	ewe's web browser. Inside is Firefox's engine, so websites work as they do in Firefox. Around it is
	an ewe window in your desktop's colors, light or dark. It comes with ewe and updates with the rest
	of the system. <kbd>Super</kbd>+<kbd>B</kbd> brings it up.
</p>

<Callout title="ewe Browser is gone">
	<p>
		ewe Web replaced the old ewe Browser. Since ewe 0.57.1 the update, <code>sudo pacman -Syu</code>,
		asks to replace ewe Browser and removes it. Your old bookmarks and history are not deleted: they
		stay in <code>~/.config/ewe-browser</code>, and in your Nextcloud if you synced them. ewe Web
		can't bring them over yet.
	</p>
</Callout>

<section>
	<h2>Find your way around</h2>
	<dl class="rows">
		<div class="row"><dt>Tabs</dt><dd>In a sidebar on the left, with the page beside it. Drag a tab to move it. Drop a tab on another one to make a group.</dd></div>
		<div class="row"><dt>Pinned sites</dt><dd>Small tiles at the top of the sidebar. Drag a tab up there to pin it. They load when you first open them.</dd></div>
		<div class="row"><dt>Workspaces</dt><dd>Separate sets of tabs, each in its own color — work, home, a trip. Their marks sit at the bottom of the sidebar; <strong>+</strong> starts a new one. <kbd>Alt</kbd>+<kbd>1</kbd> to <kbd>9</kbd> switch, and so does a four-finger swipe.</dd></div>
		<div class="row"><dt>Open something</dt><dd><kbd>Ctrl</kbd>+<kbd>T</kbd> opens a search box over the page, like ewe's launcher. Type an address or a search. Before you type, it shows the sites you visit most. <kbd>Shift</kbd>+<kbd>Enter</kbd> opens your pick beside the page.</dd></div>
		<div class="row"><dt>Address</dt><dd><kbd>Ctrl</kbd>+<kbd>L</kbd>. The field shows the site's name; click it for the full address.</dd></div>
		<div class="row"><dt>Home</dt><dd>One field, up to eight sites you visit most, and your last pages as cards. The field searches, opens an address, and finds your open tabs and the pages you know. The <strong>×</strong> on a tile or a card keeps it off the page. Settings → Home chooses what shows.</dd></div>
		<div class="row"><dt>More room</dt><dd><kbd>Ctrl</kbd>+<kbd>B</kbd> hides the sidebar; touch the left edge of the window to bring it back. <kbd>F11</kbd> gives the page the whole screen.</dd></div>
		<div class="row"><dt>Back and forward</dt><dd>A two-finger swipe on the touchpad, or the mouse's side buttons.</dd></div>
	</dl>
	<p><a href="/docs/shortcuts/">The desktop's own keys →</a></p>
</section>

<section>
	<h2>Two pages at once</h2>
	<dl class="rows">
		<div class="row"><dt>Split view</dt><dd>Drag a tab onto the page and let go on its left or right half. The two pages sit side by side. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> picks a tab or an address for the other half; press it again to go back to one page.</dd></div>
		<div class="row"><dt>Peek</dt><dd><kbd>Alt</kbd>-click a link. It opens over the page you are on. <kbd>Esc</kbd> closes it, or open it as a tab or side by side.</dd></div>
	</dl>
</section>

<section>
	<h2>Signing in with ewe Safe</h2>
	<dl class="rows">
		<div class="row"><dt>Sign in</dt><dd>On a site ewe Safe has a login for, its list shows under the username field by itself. Pick one and both fields fill. If ewe Safe is locked, it offers to unlock.</dd></div>
		<div class="row"><dt>Sign in with Google</dt><dd>Or Apple, Microsoft, GitHub, GitLab, Facebook, X, LinkedIn, Discord, Slack. ewe Web asks to remember which account you used on a site, and offers it there next time.</dd></div>
		<div class="row"><dt>Passkeys</dt><dd>When a site offers a passkey, ewe Safe can keep it, and then signs you in with it. <em>Another device</em> uses a security key instead.</dd></div>
		<div class="row"><dt>Codes, cards, addresses</dt><dd>Click the field and pick. A card fills only on a secure page, after ewe Safe asks you.</dd></div>
		<div class="row"><dt>The key</dt><dd>At the bottom of the sidebar, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd>: this site's logins and a search over all of them. Sign in, or copy a username, a password or a code.</dd></div>
		<div class="row"><dt>Sign up</dt><dd>A new password field offers <em>Use a strong password</em>, made by ewe Safe.</dd></div>
		<div class="row"><dt>Save</dt><dd>After you sign in or sign up, ewe Web asks to save the login to ewe Safe: <em>Save</em>, <em>Not now</em> or <em>Never for this site</em>. A changed password offers <em>Update</em>.</dd></div>
	</dl>
	<Callout>
		<p>
			ewe Safe is the only password manager in ewe Web. Firefox's own password and form saving is
			turned off, so your passwords live in one place. <a href="/docs/apps/safe/">About ewe Safe →</a>
		</p>
	</Callout>
</section>

<section>
	<h2>Downloads</h2>
	<dl class="rows">
		<div class="row"><dt>The list</dt><dd>A button at the bottom of the sidebar, while there are downloads. A ring goes round it while one runs. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Y</kbd> opens it too: pause, resume, cancel, try again, or show the file in its folder.</dd></div>
		<div class="row"><dt>The dock</dt><dd>With the Dock plugin, the dock shows ewe Web's downloads as well. <a href="/docs/plugins/built-in/">The Dock →</a></dd></div>
	</dl>
</section>

<section>
	<h2>Browse from another computer</h2>
	<p>
		Pair another of your ewe computers in Quick settings → <em>Sharing</em>. Then <strong>+</strong> at
		the bottom of the sidebar offers <em>Browse from another computer</em>. Pick one, and a workspace
		named after it opens. Its pages load through that computer, with their own cookies and sign-ins.
		A line under its name says whether it is connected; if not, <em>Try again</em>.
	</p>
</section>

<section>
	<h2>Privacy</h2>
	<dl class="rows">
		<div class="row"><dt>Nothing to Mozilla</dt><dd>No usage data, no studies, no Mozilla account, no sponsored tiles, no Pocket.</dd></div>
		<div class="row"><dt>No Google</dt><dd>Google Safe Browsing is off; ewe ships nothing from Google. When a site asks for your location and you allow it, the location comes from BeaconDB, an open service.</dd></div>
		<div class="row"><dt>Light or dark</dt><dd>Websites get the same light or dark as your desktop.</dd></div>
		<div class="row"><dt>Your data</dt><dd>Bookmarks, history and open tabs stay on this computer. ewe Web does not sync them yet.</dd></div>
	</dl>
</section>

<section>
	<h2>Settings and the rest</h2>
	<dl class="rows">
		<div class="row"><dt>Settings</dt><dd>Firefox's own settings, in ewe's look. Passwords, the browser's theme and <em>Make default</em> are not there: ewe Safe and ewe Settings do those. The default browser is in ewe Settings → Default apps.</dd></div>
		<div class="row"><dt>Your ewe account</dt><dd>The button at the bottom left of the sidebar shows who is signed in to ewe. It opens ewe Sync.</dd></div>
		<div class="row"><dt>From another browser</dt><dd>Settings → Account and sync can import bookmarks and history from another browser.</dd></div>
		<div class="row"><dt>Add-ons</dt><dd>From addons.mozilla.org, as in Firefox.</dd></div>
		<div class="row"><dt>Spelling</dt><dd>Right-click a word for suggestions. ewe Web checks with the dictionaries on your computer; ewe Settings → Language → Spell checking adds more.</dd></div>
		<div class="row"><dt>Memory</dt><dd>When the computer runs low on memory, a tab you haven't looked at for a while goes to sleep. It loads again when you open it.</dd></div>
		<div class="row"><dt>Its own profile</dt><dd><code>~/.mozilla/ewe-web</code>. It shares nothing with Firefox.</dd></div>
	</dl>
</section>

<PageNav />
