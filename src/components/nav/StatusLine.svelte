<script>
	import {onMount} from "svelte";

	let time = $state(new Date());

	onMount(() => {
		const interval = setInterval(() => {
			time = new Date();
		}, 1000);
		return () => clearInterval(interval);
	})

	const formatTime = (date) => {
		return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
	};
</script>

<div class="status-line">
	<span>Fort Worth, TX</span>
	<span class="separator">/</span>
	<span>{formatTime(time)}</span>
</div>

<style>
	.status-line {
		display: flex;
		gap: 0.75rem;
		align-items: center;
		font-size: 0.85rem;
		color: var(--muted-color);
	}

	.separator {
		font-weight: 300;
		opacity: 0.3;
	}
</style>
