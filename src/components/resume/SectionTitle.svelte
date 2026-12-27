<script>
    const { Icon, title } = $props();
</script>
<h2 class="section-title">
    <Icon size="1.5rem" aria-hidden="true" />
    {title}
</h2>

<style>
    .section-title {
        position: relative;
        display: flex;
        padding-bottom: 0.5rem;
        margin-bottom: 1rem;
    }

    .section-title :global(svg) {
        flex-shrink: 0;
        align-self: center;
        margin-right: 0.5rem;
        color: var(--accent-color);
    }

    .section-title::after {
        position: absolute;
        bottom: 0;
        width: 2.5rem;
        height: 2px;
        content: '';
        background: rgba(0, 0, 0, 0.2);
    }
</style>