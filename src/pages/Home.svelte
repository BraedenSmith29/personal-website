<script>
    import {GithubLogo, LinkedinLogo, EnvelopeSimple} from 'phosphor-svelte';

    const now = new Date();
    const monthsSinceJune2024 = (now.getFullYear() - 2024) * 12 + (now.getMonth() - 5);
    const experienceString = Math.floor(monthsSinceJune2024 / 12);
</script>

<div class="container">
    <section class="hero-content">
        <hgroup>
            <h1>Hey, I'm Braeden 👋</h1>
            <p class="subtitle">Software Developer at Caterpillar</p>
        </hgroup>
        <p>
            I'm a software developer at
            <a href="https://www.caterpillar.com/" class="company-link" target="_blank" rel="noopener noreferrer">Caterpillar</a>
            in Fort Worth, TX. I have {experienceString} years of experience in full stack development working
            mostly with .NET and PHP backends and a bunch of frontend frameworks.
        </p>
        <p>
            I got into software development making Minecraft mods as a kid and have been programming ever since.
            Eventually that took me to Texas A&amp;M, where I studied computer science and developed my
            web development and system design skills.
        </p>
        <p>
            Outside of work, I enjoy tinkering on my homelab or working on side projects like
            <a href="https://animap.itsbraeden.dev/" class="company-link" target="_blank" rel="noopener noreferrer">AniMap</a>
            to keep my skills sharp.
        </p>
        <p>
            Away from the keyboard, I'm happiest at home with my wife and our dog, who is the unofficial supervisor
            of every project I work on and takes the job very seriously. I also love Friday-afternoon bouldering,
            and in the winter I try to make it out to the mountains to snowboard.
        </p>
        <p>
            If you have any questions about my work or want to reach out, feel free to say hi!
        </p>

        <div class="social-links">
            <a href="https://github.com/BraedenSmith29" target="_blank" rel="noopener noreferrer">
                <GithubLogo class="social-icon" size="1.25rem" />
                <span>GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/braedensmith29/" target="_blank" rel="noopener noreferrer">
                <LinkedinLogo class="social-icon" size="1.25rem" />
                <span>LinkedIn</span>
            </a>
            <a href="mailto:braedensmith629@gmail.com">
                <EnvelopeSimple class="social-icon" size="1.25rem" />
                <span>Email</span>
            </a>
        </div>
    </section>

    <aside class="side-column">
        <img id="portrait" src="/portrait.png" alt="Braeden Smith"/>

        <section class="how-i-work-section">
            <h2>How I Work</h2>
            <p class="how-i-work-subtitle">A few habits I like to stick to</p>
            <ul class="how-i-work-list">
                <li><strong>Dig deeper.</strong> I'd rather do the research than guess. I want to know how things actually work.</li>
                <li><strong>Write for people.</strong> Code that's easy to read always saves a headache later.</li>
                <li><strong>Keep it simple.</strong> The boring solution usually beats the clever one.</li>
            </ul>
        </section>
    </aside>
</div>

<style>
    .container {
        display: flex;
        gap: 4rem;
        padding-bottom: 3rem;
    }

    .hero-content {
        flex: 2;
    }

    .hero-content > p {
        font-size: 1.15rem;
        color: var(--text-color);
        line-height: 1.7;
    }

    h1 {
        font-size: 3rem;
        margin-bottom: 0.25rem;
        letter-spacing: -0.02em;
    }

    .subtitle {
        font-size: 1.25rem;
        color: var(--accent-color);
        font-family: var(--header-font);
        margin-bottom: 1.5rem;
        font-style: italic;
    }

    .company-link {
        color: var(--accent-color);
        display: inline-block;
        margin: 0 0.1em;
    }

    .social-links {
        display: flex;
        gap: 2rem;
        margin-top: 20px;
    }

    .social-links a {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: var(--text-color);
        font-weight: 500;
    }

    .social-links span {
        text-box: trim-both cap alphabetic;
    }

    .social-links a:hover {
        color: var(--accent-color);
    }

    .side-column {
        margin-top: 10px;

        width: 300px;

        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    img#portrait {
        border-radius: 8px;
        border: 1px solid rgba(0, 0, 0, 0.1);
    }

    h2 {
        font-size: 1.5rem;
        margin-bottom: .5rem;
        color: var(--text-color);
    }

    .how-i-work-section {
        background: #fafafa;
        padding: 1.5rem 2rem;
        border-radius: 8px;
        border: 1px solid rgba(0, 0, 0, 0.03);
    }

    .how-i-work-subtitle {
        font-size: 0.9rem;
        color: var(--muted-color);
        margin-bottom: 1rem;
        font-style: italic;
    }

    .how-i-work-list {
        list-style: none;
        padding: 0;
    }

    .how-i-work-list li {
        position: relative;
        padding-left: 1.5rem;
        margin-bottom: 1rem;
        font-size: 0.95rem;
        line-height: 1.5;
        color: var(--text-color);
    }

    .how-i-work-list li::before {
        content: "→";
        position: absolute;
        left: 0;
        color: var(--accent-color);
    }
</style>
