<script>
    let {
        skill,
        slug,
    } = $props();

    const userFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
</script>

<span class="skill">
    <img src="https://cdn.simpleicons.org/{slug}/c04000?size={userFontSize}" alt="{skill}" />
    {skill}
</span>


<style>
    .skill {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        padding: 0.4rem 0.8rem;

        font-size: 0.85rem;
        font-weight: 500;
        color: var(--accent-color);
        background: var(--badge-bg-color);
        border-radius: 2rem;
    }

    img {
        user-select: none;
    }
</style>
