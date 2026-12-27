<script>
    const { children } = $props();
</script>

<ul class="details-list">
    {@render children()}
</ul>

<style>

    .details-list {
        padding: 0;
        list-style: none;
    }

    .details-list :global(li) {
        position: relative;
        padding-left: 1.25rem;
        font-size: 0.95rem;
        line-height: 1.5;
        color: var(--text-color);

        &:not(:last-child) {
            margin-bottom: 0.5rem;
        }

        &::before {
            position: absolute;
            left: 0;
            color: var(--accent-color);
            content: '•';
        }
    }
</style>