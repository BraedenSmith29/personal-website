<script>
	let time = $state(new Date());

	$effect(() => {
		const interval = setInterval(() => {
			time = new Date();
		}, 1000);
		return () => clearInterval(interval);
	});

	const formatTime = (date) => {
		return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
	};

</script>

<div class="status-line">
	<span class="location">Fort Worth, TX</span>
	<span class="separator">/</span>
	<span class="time">{formatTime(time)}</span>
</div>

<style>
	.status-line {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-family: var(--body-font);
		font-size: 0.85rem;
		color: var(--muted-color);
	}

	.location {
		font-weight: 500;
	}

	.time {
		font-variant-numeric: tabular-nums;
		font-weight: 500;
	}

	.separator {
		opacity: 0.3;
		font-weight: 300;
	}

	@media (max-width: 600px) {
		.status-line {
			display: none;
		}
	}
</style>
