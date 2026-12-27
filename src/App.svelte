<script>
	import Nav from './components/nav/Nav.svelte';
	import Home from './pages/Home.svelte';
	import Resume from './pages/Resume.svelte';
	import Projects from './pages/Projects.svelte';
	import Writings from './pages/Writings.svelte';
	import WritingDetail from './pages/WritingDetail.svelte';
	import { router } from './lib/router.svelte.js';

	const pages = {
		'/': Home,
		'/resume': Resume,
		'/projects': Projects,
		'/writings': Writings,
	};

	let Page = $derived.by(() => {
		if (pages[router.path]) return pages[router.path];
		if (router.path.startsWith('/writings/')) return WritingDetail;
		return Home;
	});
</script>

<header>
	<Nav />
</header>
<main>
	<Page />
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