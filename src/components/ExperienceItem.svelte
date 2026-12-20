<script>
	let { title, organization, location, dates, children } = $props();
</script>

<div>
	<div class="header">
		<div>
			<h3>{title}</h3>
			<p class="subtitle">{organization} • {location}</p>
		</div>
		<span class="dates">{dates}</span>
	</div>
	{@render children()}
</div>

<style>
	.header {
		display: flex;
		gap: 1rem;
		align-items: baseline;
		justify-content: space-between;
		margin-bottom: 0.5rem;
	}

	.subtitle {
		font-family: Georgia, "Times New Roman", serif;
		font-size: 1.1rem;
		color: var(--accent-color);
	}

	.dates {
		font-size: 0.9rem;
		color: var(--muted-color);
	}

	@media (max-width: 45rem) {
		.header {
			flex-direction: column;
			gap: 0;
			margin-bottom: 0.75rem;
		}
	}
</style>