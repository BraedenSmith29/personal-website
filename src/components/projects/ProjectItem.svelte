<script>
    import { GithubLogo } from "phosphor-svelte";

    const { children, projectName, sourceUrl, dates } = $props();
</script>

<div class="project-item">
    <div class="header">
        <div class="title-group">
            <h3>{projectName}</h3>
            {#if sourceUrl}
                <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
                    <GithubLogo size="1.125rem" />
                    <span>GitHub</span>
                </a>
            {/if}
        </div>
        <span class="dates">{dates}</span>
    </div>

    {@render children()}
</div>

<style>
    .project-item {
        padding: 1.5rem 0;
    }

    .header {
        display: flex;
        gap: 1rem;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 0.5rem;
    }

    .title-group {
        display: flex;
        gap: 0.75rem;
        align-items: center;
    }

    .title-group a {
        display: flex;
        gap: 0.4rem;
        align-items: center;
        font-size: 0.9rem;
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

        .title-group {
            align-items: baseline;
            justify-content: space-between;
            width: 100%;
        }
    }
</style>
