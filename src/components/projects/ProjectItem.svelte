<script>
    import { ArrowRight, GithubLogo } from "phosphor-svelte";
    import { anchorNavigate } from "../../lib/router.svelte.js";

    const { children, id, projectName, sourceUrl, dates } = $props();
</script>

<div class="project-item">
    <div class="header">
        <div class="title-group">
            <h3>{projectName}</h3>
            {#if sourceUrl}
                <a class="project-link" href={sourceUrl} target="_blank" rel="noopener noreferrer">
                    <GithubLogo size="1.125rem" />
                    <span>GitHub</span>
                </a>
            {/if}
        </div>
        <span class="dates">{dates}</span>
    </div>

    {@render children()}

    <a class="more-info" href="/projects/{id}" onclick={anchorNavigate}>
        <span>More details</span>
        <ArrowRight size="1rem" />
    </a>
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

    .project-link {
        display: flex;
        gap: 0.4rem;
        align-items: center;
        padding: 1rem;
        margin: -1rem;
        font-size: 0.9rem;
        color: var(--accent-color);
    }

    .dates {
        font-size: 0.9rem;
        color: var(--muted-color);
    }

    .more-info {
        display: flex;
        gap: 0.4rem;
        align-items: center;
        width: fit-content;
        padding: 1rem;
        margin: 0 -1rem -1rem;
        color: var(--accent-color);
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
