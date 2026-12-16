<script>
	let { title, company, location, dates, children } = $props();
</script>

<div class="experience-item">
	<div class="resume-item-header">
		<div class="job-info">
			<h3 class="job-title">{title}</h3>
			<p class="company">{company} • {location}</p>
		</div>
		<span class="dates">{dates}</span>
	</div>
	{@render children()}
</div>

<style>
	.experience-item {
		padding: 1.5rem;
		margin: 0 -1.5rem;
		position: relative;
	}

	.experience-item:first-child {
		padding-top: 0;
	}

	.experience-item:not(:last-child)::after {
		content: '';
		position: absolute;
		bottom: -0.5rem;
		left: 0;
		right: 0;
		height: 1px;
		background: rgba(0, 0, 0, 0.05);
	}

	.resume-item-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 0.5rem;
		gap: 1rem;
	}

	.job-title {
		font-size: 1.5rem;
		margin-bottom: 0;
	}

	.company {
		font-family: var(--header-font);
		color: var(--accent-color);
		font-weight: 500;
		font-size: 1.1rem;
		margin-top: 0.25rem;
		margin-bottom: 0;
	}

	.dates {
		font-size: 0.9rem;
		color: var(--muted-color);
		font-weight: 500;
		white-space: nowrap;
	}

	@media (max-width: 600px) {
		.resume-item-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.25rem;
		}

		.job-title {
			font-size: 1.25rem;
		}
	}
</style>