<script>
	import ProjectItem from "../components/projects/ProjectItem.svelte";
	import TechStack from "../components/shared/TechStack.svelte";
	import DetailsList from "../components/shared/DetailsList.svelte";
</script>

<hgroup>
	<h1>Projects</h1>
	<p>A selection of things I've built, from web apps to browser extensions and infrastructure.</p>
</hgroup>
<div class="projects-list">
	<ProjectItem
		id="animap"
		projectName="AniMap"
		sourceUrl="https://github.com/BraedenSmith29/animap"
		dates="March 2026 - May 2026"
	>
		<TechStack>
			<li>Go</li>
			<li>React</li>
			<li>Docker</li>
			<li>Cloudflare</li>
		</TechStack>

		<p class="description">A small web app for visualizing entire anime series at once, allowing insight into watch order, spin-off relationships, and more.</p>

		<DetailsList>
			<li>Built and shipped a full-stack web app leveraging third-party APIs to visualize anime series relationships.</li>
			<li>Implemented a recursive graph-building engine to efficiently map deep relationship networks as interactive graphs.</li>
			<li>Prevented over-fetching with smart lazy loading, improving clarity and cutting some load times by 90%+.</li>
			<li>Ensured reliability with third-party rate-limiting, request cancellation, caching, and robust error handling.</li>
			<li>Self-hosted on local homelab hardware using Docker and Cloudflare Tunnels for security.</li>
		</DetailsList>
	</ProjectItem>
	<ProjectItem
		id="dedupe"
		projectName="Dedupe: Tab Deduplicator"
		sourceUrl="https://github.com/BraedenSmith29/dedupe"
		dates="February 2026 - March 2026"
	>
		<TechStack>
			<li>TypeScript</li>
			<li>WebExtensions API</li>
		</TechStack>

		<p class="description">Dedupe is a browser extension that minimizes duplicate tabs, keeping you organized and saving some system resources.</p>

		<DetailsList>
			<li>Built and published a Firefox extension using TypeScript and the WebExtensions API, available on the Add-Ons store.</li>
			<li>Solved browser event race conditions by designing a state machine that defers deduplication decisions until all relevant lifecycle data has been collected.</li>
			<li>Implemented a full settings system with configurable deduplication behavior, domain whitelisting/blacklisting, pause toggling, and keyboard shortcuts.</li>
		</DetailsList>
	</ProjectItem>
	<ProjectItem
		id="homelab"
		projectName="Personal Homelab Server"
		dates="Ongoing"
	>
		<TechStack>
			<li>Ubuntu Server</li>
			<li>Bash</li>
			<li>Docker</li>
		</TechStack>

		<p class="description">Built and maintain a self-hosted homelab running Ubuntu Server with 15+ containerized services.</p>

		<DetailsList>
			<li>Architected multi-container infrastructure using Docker Compose to manage service dependencies, inter-container networking, and data persistence across the stack.</li>
			<li>Configured and automated encrypted backups to Backblaze B2 using cron jobs with bash scripts.</li>
			<li>Implemented security including container isolation, SSH key authentication, and least-privilege user permissions.</li>
		</DetailsList>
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
		padding: 1.5rem;
		margin: 0 -1.5rem;
		border-radius: 8px;
		transition: background-color 0.2s ease, opacity 0.2s ease;

		/** Only hover effect for actual mice/touchpads **/
		@media (hover: hover) and (pointer: fine) {
			&:hover {
				background-color: var(--card-bg-color);
				opacity: 0.9;
			}
		}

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

	.description {
		margin-bottom: 1rem;
		font-size: 1rem;
		color: var(--text-color);
	}
</style>
