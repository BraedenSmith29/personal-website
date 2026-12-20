<script>
	import StatusLine from './StatusLine.svelte';
	import { router, navigate } from '../lib/router.svelte.js';

	const currentPath = $derived("/" + router.path.split('/')[1]);

	function handleNav(e) {
		e.preventDefault();
		navigate(e.target.getAttribute('href'));
	}
</script>

{#snippet navLink(href, pageName)}
	<a {href}
	   onclick={handleNav}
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
		<ul class="links">
			<li>
				{@render navLink("/", "Home")}
			</li>
			<li>
				{@render navLink("/resume", "Resume")}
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
		user-select: none;
	}

	.links {
		position: relative;
		display: flex;
		gap: 2.5rem;
		padding: 0;
		list-style: none;
	}

	.links a {
		position: relative;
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
			grid-template-columns: minmax(0, 1fr) auto;
			padding: 0 1rem;
		}

		.nav-center {
			justify-self: end;
		}

		.nav-right {
			display: none;
		}

		.name {
			font-size: clamp(1.25rem, 5vw, 1.75rem);
		}

		.links {
			gap: 1rem;
		}
	}
</style>
