<script>
    import {GithubLogo, LinkedinLogo, EnvelopeSimple} from 'phosphor-svelte';

    const now = new Date();
    const monthsSinceJune2024 = (now.getFullYear() - 2024) * 12 + (now.getMonth() - 5);
    const experienceString = Math.floor(monthsSinceJune2024 / 12);
</script>

<div class="container">
    <section class="about">
        <hgroup class="about-heading">
            <h1>Hey, I'm Braeden 👋</h1>
            <p>Software Developer at Caterpillar</p>
        </hgroup>

        <img class="portrait" src="/portrait.png" alt="Braeden Smith"/>

        <div class="about-content">
            <p>
                I'm a software developer at
                <a href="https://www.caterpillar.com/" target="_blank" rel="noopener noreferrer">Caterpillar</a>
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
                <a href="https://animap.itsbraeden.dev/" target="_blank" rel="noopener noreferrer">AniMap</a>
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
        </div>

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

    <aside>
        <img class="portrait" src="/portrait.png" alt="Braeden Smith"/>

        <section class="how-i-work">
            <h3>How I Work</h3>
            <p>A few habits I like to stick to</p>
            <ul>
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
    }

    .about {
        flex: 2;
    }

    .about-heading h1 {
        margin-bottom: 0.25rem;
        letter-spacing: -0.02em;
    }

    .about-heading p {
        margin-bottom: 1rem;
        font-family: Georgia, "Times New Roman", serif;
        font-size: 1.25rem;
        font-style: italic;
        color: var(--accent-color);
    }

    .about img.portrait {
        display: none;
    }

    .about-content p {
        margin-bottom: 1rem;
        font-size: 1.15rem;
        line-height: 1.7;
    }

    .about-content a {
        margin: 0 0.15em;
        color: var(--accent-color);
    }

    .social-links {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem 2rem;
        margin-top: 1.5rem;
    }

    .social-links a {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        font-weight: 500;
        color: var(--text-color);
        user-select: none;

        &:hover {
            color: var(--accent-color);
        }
    }

    .social-links span {
        text-box: trim-both cap alphabetic;
    }

    aside {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 1rem;
        min-width: 15rem;
        max-width: 18.75rem;
        margin-top: 0.5rem;
    }

    img.portrait {
        border: 1px solid rgba(0, 0, 0, 0.1);
        border-radius: 0.5rem;
    }

    .how-i-work {
        padding: 1.5rem 2rem;
        background: var(--card-bg-color);
        border: 1px solid rgba(0, 0, 0, 0.03);
        border-radius: 0.5rem;
    }

    .how-i-work h3 {
        margin-bottom: .5rem;
    }

    .how-i-work p {
        margin-bottom: 1rem;
        font-size: 0.9rem;
        font-style: italic;
        color: var(--muted-color);
    }

    .how-i-work ul {
        padding: 0;
        list-style: none;
    }

    .how-i-work li {
        &::before {
            position: absolute;
            left: 0;
            color: var(--accent-color);
            content: "→";
        }

        position: relative;
        padding-left: 1.5rem;
        margin-bottom: 1rem;
        font-size: 0.95rem;
        line-height: 1.5;
    }

    @media (max-width: 45rem) {
        .container {
            flex-direction: column-reverse;
            gap: 1.5rem;
            align-items: center;
        }

        .about-heading {
            text-align: center;
        }

        .about img.portrait {
            display: block;
            width: 100%;
            max-width: 18.75rem;
            margin: 0.5rem auto;
        }

        aside {
            display: none;
        }

        .how-i-work {
            display: none;
        }
    }
</style>
