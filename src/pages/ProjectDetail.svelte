<script>
	import { projects } from '../lib/projects.js';
	import { router, navigate } from '../lib/router.svelte.js';
	import { GithubLogo, Globe, ArrowLeft } from 'phosphor-svelte';

	let id = $derived(router.path.split('/').pop());
	let project = $derived(projects.find(p => p.id === id));

	function handleBack(e) {
		e.preventDefault();
		navigate('/projects');
	}
</script>

<div class="container">
	{#if project}
		<a href="#/projects" onclick={handleBack} class="back-link">
			<ArrowLeft size={16} />
			<span>Back to Projects</span>
		</a>

		<header class="project-header">
			<div class="title-row">
				<h1>{project.name}</h1>
				{#if project.link}
					<a href={project.link} target="_blank" rel="noopener noreferrer" class="external-link">
						{#if project.link.includes('github.com')}
							<GithubLogo size={24} />
						{:else}
							<Globe size={24} />
						{/if}
					</a>
				{/if}
			</div>
			<p class="dates">{project.dates}</p>
			
			<div class="tech-stack">
				{#each project.tech as t}
					<span class="tech-tag">{t}</span>
				{/each}
			</div>
		</header>

		<div class="content">
			<section class="overview">
				<h2>Overview</h2>
				<p>{project.longDescription || project.description}</p>
			</section>

			<section class="highlights">
				<h2>Key Highlights</h2>
				<ul class="points">
					{#each project.points as point}
						<li>{point}</li>
					{/each}
				</ul>
			</section>
		</div>
	{:else}
		<div class="not-found">
			<h1>Project Not Found</h1>
			<p>Sorry, the project you're looking for doesn't exist.</p>
			<a href="#/projects" onclick={handleBack}>Return to Projects</a>
		</div>
	{/if}
</div>

<style>
	p {
		margin-bottom: 1rem;
	}

	ul {
		list-style-position: inside;
	}

	.container {
		max-width: 1000px;
		padding: 4rem 2rem;
		margin: 0 auto;
	}

	@media (max-width: 600px) {
		.container {
			padding: 2rem 1.5rem;
		}
	}
	
	.back-link {
		display: inline-flex;
		gap: 0.5rem;
		align-items: center;
		margin-bottom: 2rem;
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--muted-color);
	}

	.back-link:hover {
		color: var(--accent-color);
		text-decoration: none;
	}

	.project-header {
		padding-bottom: 2rem;
		margin-bottom: 3rem;
		border-bottom: 1px solid rgba(0, 0, 0, 0.05);
	}

	.title-row {
		display: flex;
		gap: 1.5rem;
		align-items: center;
		margin-bottom: 0.5rem;
	}

	.title-row h1 {
		margin-bottom: 0;
		font-size: 3rem;
	}

	.external-link {
		display: flex;
		align-items: center;
		color: var(--accent-color);
		opacity: 0.8;
		transition: opacity 0.2s;
	}

	.external-link:hover {
		opacity: 1;
	}

	.dates {
		margin-bottom: 1.5rem;
		font-size: 1.1rem;
		font-style: italic;
		color: var(--muted-color);
	}

	.tech-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.tech-tag {
		padding: 0.25rem 0.75rem;
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--muted-color);
		background: var(--badge-bg-color);
		border-radius: 4px;
	}

	.content h2 {
		margin-top: 3rem;
		margin-bottom: 1.5rem;
		font-size: 1.75rem;
	}

	.overview p {
		max-width: 750px;
		font-size: 1.1rem;
		line-height: 1.8;
		color: var(--text-color);
	}

	.points {
		max-width: 750px;
		list-style: none;
	}

	.points li {
		position: relative;
		padding-left: 1.5rem;
		margin-bottom: 1rem;
		font-size: 1.05rem;
		line-height: 1.6;
	}

	.points li::before {
		position: absolute;
		left: 0;
		color: var(--accent-color);
		content: '→';
	}

	.not-found {
		padding: 4rem 0;
		text-align: center;
	}

	@media (max-width: 600px) {
		.title-row h1 {
			font-size: 2.25rem;
		}
		
		.title-row {
			gap: 1rem;
		}
	}
</style>
