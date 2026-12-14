<script>
	import Nav from './components/Nav.svelte';
	import Home from './pages/Home.svelte';
</script>

<header>
	<Nav />
</header>
<main>
	<Home />
</main>

<style>
	header {
		padding: 1rem 0;
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
	}

	main {
		max-width: 65rem;
		padding: 4rem 2rem;
		margin: 0 auto;
	}

	@media (max-width: 45rem) {
		header {
			padding: 0.75rem 0;
		}

		main {
			padding: 2rem;
		}
	}
</style>