<script>
    let {
        skill,
        slug,
    } = $props();
</script>

<span class="tag">
    <img src="https://cdn.simpleicons.org/{slug}/c04000?size=16" alt="{skill}" />
    {skill}
</span>


<style>
    .tag {
        background: rgba(0, 0, 0, 0.05);
        color: var(--accent-color);
        padding: 0.4rem 0.8rem;
        border-radius: 2rem;
        font-size: 0.85rem;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
    }
</style>
