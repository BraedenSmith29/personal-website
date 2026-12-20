<script>
    const { children } = $props();
</script>

<ul class="tech-stack">
    {@render children()}
</ul>

<style>
    .tech-stack {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        padding: 0;
        margin-bottom: 1rem;
        list-style: none;
    }

    .tech-stack :global(li) {
        padding: 0.2rem 0.5rem;
        font-size: 0.75rem;
        color: var(--muted-color);
        background: var(--badge-bg-color);
        border-radius: 0.25rem;
    }
</style>