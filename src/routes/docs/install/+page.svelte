<script>
	import Code from '$lib/docs/Code.svelte';
	import Callout from '$lib/docs/Callout.svelte';
	import PageNav from '$lib/docs/PageNav.svelte';
	import { OS_REPO } from '$lib/nav.js';
	const INSTALL_DOC = OS_REPO + '/blob/main/docs/INSTALL.md';
</script>

<svelte:head>
	<title>Install ewe — ewe docs</title>
	<meta
		name="description"
		content="Install ewe OS from the ISO: your language first, about ten minutes, all ten of ewe's apps plus the plugins and apps you want, and the disk you choose is erased. Plus the headless path and adding ewe to an existing Arch install."
	/>
</svelte:head>

<p class="eyebrow">Get started</p>
<h1>Install ewe.</h1>
<p class="lede">
	Download the image, verify it, write it to a stick, and boot in UEFI mode with Secure Boot off. The
	stick runs the real desktop, so you can try everything before you commit; nothing touches your
	disks until you press the install button on the Summary. One difference from an installed ewe: the live stick has the Dock
	<a href="/docs/plugins/built-in/">plugin</a> so <em>Install ewe</em> has a place to sit — your install starts
	without it unless you pick it.
</p>

<div class="btns"><a class="btn primary" href="/download/">Download the ISO →</a></div>

<section>
	<h2>The screens</h2>
	<p>
		The installer asks only what is personal to you. Everything technical is decided, and the
		summary shows you what was decided before anything is written.
	</p>
	<p>
		The steps are on the left, with a check on each one you have answered; click one to go back and
		change it. <strong>Next</strong> is at the bottom right. <strong>Quit</strong>, at the bottom left,
		closes the installer before the install starts.
	</p>
	<dl class="rows">
		<div class="row"><dt>Language</dt><dd>Every language, named in its own words, with a search. Picking one suggests the rest: region, keyboard, date formats, spell checking, and typing for Chinese, Japanese, Korean, Vietnamese and Indian languages. If Arch has no dictionary for your language, it says so and checks English.</dd></div>
		<div class="row"><dt>Keyboard</dt><dd>The layouts your language uses, in order, with a field to try them; the stick switches as you choose. A language that doesn't type a–z gets English (US) first, so your user name and password type the same on the login screen and the console. Super+Space switches.</dd></div>
		<div class="row"><dt>Network</dt><dd>The install downloads the system, so this screen waits for a connection. A cable just works; Wi-Fi is joined here.</dd></div>
		<div class="row"><dt>Time and place</dt><dd>Detected from the network and shown to you, never silently trusted, plus <strong>Formats</strong>: how dates, times, numbers and money look, with an example.</dd></div>
		<div class="row"><dt>Disk</dt><dd>Which disk. <strong>It is erased entirely.</strong></dd></div>
		<div class="row"><dt>Your login</dt><dd>Your name (optional), a user name, the password twice — a typo would lock you out — and a computer name. A user name starts with a letter; a computer name is lowercase letters, digits and dashes. The screen says what is wrong as you type, and Next waits.</dd></div>
		<div class="row"><dt>Your ewe account</dt><dd>Optional: sign in to your Nextcloud, and the settings, folders and apps of your other ewe computer come back. Skip it and sign in later from ewe Sync.</dd></div>
		<div class="row"><dt>Plugins</dt><dd>The seventeen plugins that ship with ewe — the dock, ewe Safe in the bar, Shaun, music, mail, Cast to TV and more. Nothing is ticked; pick what you want, or nothing — <strong>Komble → Plugins</strong> has all of them later. <a href="/docs/plugins/built-in/">What each one is →</a></dd></div>
		<div class="row"><dt>Apps</dt><dd>One line first: every install comes with all ten of ewe's apps — ewe Web, ewe Files, ewe Player, ewe Viewer, ewe Mail, ewe Safe, ewe Mobile, ewe Sync, ewe Settings and Komble. Nothing to tick. Then, optional: popular apps for day one, from Komble's list. Apps from Arch's repositories install with the system (Steam also turns on 32-bit support). Apps from the AUR or AppImages wait in <strong>Komble → For you</strong> after you sign in: the installer never builds them, so you review each one first.</dd></div>
		<div class="row"><dt>Summary</dt><dd>Everything you chose, ewe's apps, plugins and apps included, and the decided stack. The only install button, <em>Erase /dev/… and install ewe</em>, sits at the bottom, always in sight.</dd></div>
		<div class="row"><dt>Install</dt><dd>A last connectivity check, then a progress bar that names each step in words — the base system, ewe and its apps, an update so the first boot owes none, your language's typing and spelling, your plugins and apps — then <em>ewe is installed</em> and <em>Restart now</em>. If a step fails it says why and offers <em>Try again</em>. If the connection drops before anything was written, it says so and sends you back to Network. A plugin or app that could not be installed never fails the install: the Done screen names it and says where to get it.</dd></div>
	</dl>
	<Callout type="warning" title="Whole-disk installs only">
		<p>
			There is no dual-boot and no manual partitioning path yet. The chosen disk is erased. Install
			on a machine you can afford to reinstall.
		</p>
	</Callout>
</section>

<section>
	<h2>Headless and scripted</h2>
	<p>
		The graphical installer drives a privileged helper with fixed verbs, and the same primitives are
		a command on the live session. That is the path for scripted or headless installs, and for
		resuming an interrupted one.
	</p>
	<Code code={`ewe-install --help
ewe-install --addons ewe.dock,ewe.clipboard     # the plugins decided up front`} />
	<p><a href="/docs/cli/ewe-install/">The ewe-install reference →</a></p>
</section>

<section>
	<h2>Just the desktop, on Arch you already have</h2>
	<p>
		ewe is a normal package in a normal repository. Add <code>[ewe]</code> to your
		<code>pacman.conf</code>, then install it, deploy for your user, and run the system side —
		greeter, boot splash, hibernation — as your user, never with <code>sudo</code>:
	</p>
	<Code
		code={`sudo pacman -S ewe ewe-safe ewe-mobile             # the desktop, ewe's ten apps and dependencies
ewe-setup                                          # deploy it for your user
bash /usr/share/ewe/install.sh --no-packages       # the system side; it asks for sudo where needed
ewe-plugin install ewe.dock                        # the plugins you want, one by one`}
	/>
	<p>
		Or let the installer do the layering, including the greeter and the boot splash, with
		<code>ewe-install --layer-only</code>.
	</p>
</section>

<section>
	<h2>Deeper</h2>
	<p>
		The <a href={INSTALL_DOC}>install guide</a> in the distro repository carries the full path, the
		decided stack in detail, and what to do when a step goes wrong.
	</p>
</section>

<PageNav />

<style>
	.btns {
		margin-top: var(--space-md);
	}
</style>
