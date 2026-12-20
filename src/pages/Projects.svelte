<script>
	import ProjectItem from "../components/projects/ProjectItem.svelte";
</script>

<hgroup>
	<h1>Projects</h1>
	<p>A selection of things I've built, from web apps to browser extensions and infrastructure.</p>
</hgroup>
<div class="projects-list">
	<ProjectItem
		projectName="AniMap"
		sourceUrl="https://github.com/BraedenSmith29/animap"
		dates="March 2026 - May 2026"
	>
		<div class="tech-stack">
			<span>Go</span>
			<span>React</span>
			<span>Docker</span>
			<span>Cloudflare</span>
		</div>

		<p class="description">A small web app for visualizing entire anime series at once, allowing insight into watch order, spin-off relationships, and more.</p>

		<ul class="project-points">
			<li>Built and shipped a full-stack web app leveraging third-party APIs to visualize anime series relationships.</li>
			<li>Implemented a recursive graph-building engine to efficiently map deep relationship networks as interactive graphs.</li>
			<li>Prevented over-fetching with smart lazy loading, improving clarity and cutting some load times by 90%+.</li>
			<li>Ensured reliability with third-party rate-limiting, request cancellation, caching, and robust error handling.</li>
			<li>Self-hosted on local homelab hardware using Docker and Cloudflare Tunnels for security.</li>
		</ul>
	</ProjectItem>
	<ProjectItem
		projectName="Dedupe: Tab Deduplicator"
		sourceUrl="https://github.com/BraedenSmith29/dedupe"
		dates="February 2026 - March 2026"
	>
		<div class="tech-stack">
			<span>TypeScript</span>
			<span>WebExtensions API</span>
		</div>

		<p class="description">Dedupe is a browser extension that minimizes duplicate tabs, keeping you organized and saving some system resources.</p>

		<ul class="project-points">
			<li>Built and published a Firefox extension using TypeScript and the WebExtensions API, available on the Add-Ons store.</li>
			<li>Solved browser event race conditions by designing a state machine that defers deduplication decisions until all relevant lifecycle data has been collected.</li>
			<li>Implemented a full settings system with configurable deduplication behavior, domain whitelisting/blacklisting, pause toggling, and keyboard shortcuts.</li>
		</ul>
	</ProjectItem>
	<ProjectItem
		projectName="Personal Homelab Server"
		dates="Ongoing"
	>
		<div class="tech-stack">
			<span>Ubuntu Server</span>
			<span>Bash</span>
			<span>Docker</span>
		</div>

		<p class="description">Built and maintain a self-hosted homelab running Ubuntu Server with 15+ containerized services.</p>

		<ul class="project-points">
			<li>Architected multi-container infrastructure using Docker Compose to manage service dependencies, inter-container networking, and data persistence across the stack.</li>
			<li>Configured and automated encrypted backups to Backblaze B2 using cron jobs with bash scripts.</li>
			<li>Implemented security including container isolation, SSH key authentication, and least-privilege user permissions.</li>
		</ul>
	</ProjectItem>
</div>

<style>
	hgroup {
		margin-bottom: 1rem;
	}

	hgroup p {
		margin: 0;
		font-size: 1.1rem;
		color: var(--muted-color);
	}

	.projects-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.projects-list > :global(*) {
		position: relative;

		&:not(:last-child)::after {
			position: absolute;
			right: 0;
			bottom: -0.5rem;
			left: 0;
			height: 1px;
			content: '';
			background: rgba(0, 0, 0, 0.05);
		}
	}

	.tech-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.tech-stack span {
		padding: 0.2rem 0.5rem;
		font-size: 0.75rem;
		color: var(--muted-color);
		background: var(--badge-bg-color);
		border-radius: 0.25rem;
	}

	.description {
		margin-bottom: 1rem;
		font-size: 1rem;
		color: var(--text-color);
	}

	.project-points {
		padding: 0;
		list-style: none;
	}

	.project-points li {
		position: relative;
		padding-left: 1.25rem;
		font-size: 0.95rem;
		line-height: 1.5;
		color: var(--text-color);
	}

	.project-points li:not(:last-child) {
		margin-bottom: 0.5rem;
	}

	.project-points li::before {
		position: absolute;
		left: 0;
		color: var(--accent-color);
		content: '•';
	}
</style>
