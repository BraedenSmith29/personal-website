<script>
	import Nav from './components/Nav.svelte';
	import Home from './pages/Home.svelte';
</script>

<Nav />
<main>
	<Home />
</main>

<style>
	main {
		max-width: 65rem;
		padding: 4rem 2rem;
		margin: 0 auto;
	}

	@media (max-width: 45rem) {
		main {
			padding: 2rem;
		}
	}
</style>