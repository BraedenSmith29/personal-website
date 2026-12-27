<script>
	import { onMount } from 'svelte';
	import StatusLine from './StatusLine.svelte';
	import { router, navigate } from '../../lib/router.svelte.js';

	const currentPath = $derived("/" + router.path.split('/')[1]);

	let linkElements = $state([]);
	const activeLink = $derived(linkElements[currentPath]);

	let indicatorStyle = $derived(getIndicatorStyle(activeLink));

	function updateIndicator() {
		indicatorStyle = getIndicatorStyle(activeLink);
	}

	function getIndicatorStyle(element) {
		if (element) {
			const left = element.offsetLeft + element.offsetWidth / 2;
			return `left: ${left}px; opacity: 1;`;
		} else {
			return 'opacity: 0;';
		}
	}

	onMount(() => {
		window.addEventListener('resize', updateIndicator);
		return () => window.removeEventListener('resize', updateIndicator);
	});

	function handleNav(e) {
		if (
			e.defaultPrevented ||
			e.button !== 0 ||
			e.ctrlKey ||
			e.shiftKey ||
			e.altKey ||
			e.metaKey
		) {
			return;
		}

		e.preventDefault();
		navigate(e.currentTarget.getAttribute('href'));
	}
</script>

{#snippet navLink(href, pageName)}
	<a {href}
	   onclick={handleNav}
	   bind:this={linkElements[href]}
	   class:active={href === currentPath}
	>
		{pageName}
	</a>
{/snippet}

<div class="nav-container">
	<div class="nav-left">
		<a href="/" onclick={handleNav} class="name">Braeden Smith</a>
	</div>

	<nav class="nav-center">
		<div class="nav-indicator" style={indicatorStyle} aria-hidden="true"></div>
		<ul class="links">
			<li>
				{@render navLink("/", "Home")}
			</li>
			<li>
				{@render navLink("/resume", "Resume")}
			</li>
			<li>
				{@render navLink("/projects", "Projects")}
			</li>
			<li>
				{@render navLink("/writings", "Writings")}
			</li>
		</ul>
	</nav>

	<div class="nav-right">
		<StatusLine />
	</div>
</div>

<style>
	.nav-container {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		gap: 1rem;
		align-items: center;

		max-width: 70rem;
		padding: 0 2rem;
		margin: 0 auto;
	}

	.nav-left {
		justify-self: start;
	}

	.nav-center {
		justify-self: center;
	}

	.nav-right {
		justify-self: end;
	}

	.name {
		font-family: 'Zodiak', serif;
		font-size: 2rem;
		font-weight: 800;

		color: var(--text-color);
		letter-spacing: -0.02em;
		text-decoration: none;
	}

	nav {
		position: relative;
		user-select: none;
	}

	.nav-indicator {
		position: absolute;
		bottom: -0.4rem;

		width: 0.25rem;
		height: 0.25rem;
		background: var(--accent-color);
		border-radius: 50%;

		transform: translateX(-50%);
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.links {
		display: flex;
		gap: 1rem;
		padding: 0;
		list-style: none;
	}

	.links a {
		position: relative;
		padding: 0.75rem;
		font-weight: 500;
		color: var(--muted-color);

		&:hover {
			color: var(--text-color);
		}

		&.active {
			color: var(--accent-color);
		}
	}

	@media (max-width: 45rem) {
		.nav-container {
			grid-template-columns: auto;
			gap: 0;
			padding: 0 1rem;
			margin-bottom: 0.5rem;
		}

		.nav-left {
			justify-self: center;
		}

		.nav-right {
			display: none;
		}

		.links {
			gap: 0.25rem;
		}

		.links a {
			padding: 0.5rem;
		}
	}
</style>
