<script>
	import Nav from './components/Nav.svelte';
	import Home from './pages/Home.svelte';
	import Resume from './pages/Resume.svelte';
	import Projects from './pages/Projects.svelte';
	import ProjectDetail from './pages/ProjectDetail.svelte';
	import Contact from './pages/Contact.svelte';
	import { router } from './lib/router.svelte.js';

	const pages = {
		'/': Home,
		'/resume': Resume,
		'/projects': Projects,
		'/contact': Contact
	};

	let Page = $derived.by(() => {
		if (pages[router.path]) return pages[router.path];
		if (router.path.startsWith('/projects/')) return ProjectDetail;
		return Home;
	});

	$inspect(router.path)
</script>

<Nav />

<main>
	<Page />
</main>


<style>
</style>