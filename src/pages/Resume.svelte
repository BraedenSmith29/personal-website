<script>
	import { Briefcase, GraduationCap, Code, User, FilePdf } from 'phosphor-svelte';
	import SkillBadge from "../components/SkillBadge.svelte";
	import ExperienceItem from "../components/ExperienceItem.svelte";
</script>

<div class="page-header">
    <hgroup>
        <h1>Resume</h1>
        <p>A brief overview of my professional experience and skills.</p>
    </hgroup>
    <a href="/Resume.pdf" target="_blank" class="btn-download">
        <FilePdf size="1.25rem" />
        View PDF
    </a>
</div>
<section class="summary-section">
    <h2 class="section-title"><User size="1.5rem" aria-hidden="true" />Summary</h2>
	<p>
		Software Developer with 2+ years of experience shipping production web applications. Experienced
		across the full stack with a focus on performance, reliability, and clean system design. Passionate
		about building things people users love to use.
	</p>
</section>
<section class="skills-section">
    <h2 class="section-title"><Code size="1.5rem" aria-hidden="true" />Skills</h2>
    <div class="skills-grid">
        <div class="skill-group">
            <h3>Languages</h3>
            <div class="skill-badges">
                <SkillBadge skill="TypeScript" slug="typescript" />
                <SkillBadge skill="JavaScript" slug="javascript" />
                <SkillBadge skill="C#" slug="dotnet" />
                <SkillBadge skill="SQL" slug="sqlite" />
                <SkillBadge skill="PHP" slug="php" />
                <SkillBadge skill="HTML" slug="html5" />
                <SkillBadge skill="CSS" slug="css" />
                <SkillBadge skill="Java" slug="openjdk" />
                <SkillBadge skill="Go" slug="go" />
                <SkillBadge skill="C++" slug="cplusplus" />
                <SkillBadge skill="Python" slug="python" />
                <SkillBadge skill="Ruby" slug="ruby" />
            </div>
        </div>
        <div class="skill-group">
            <h3>Technologies</h3>
            <div class="skill-badges">
                <SkillBadge skill="React" slug="react" />
                <SkillBadge skill="jQuery" slug="jquery" />
                <SkillBadge skill="Svelte" slug="svelte" />
                <SkillBadge skill="Ruby on Rails" slug="rubyonrails" />
                <SkillBadge skill="Docker" slug="docker" />
                <SkillBadge skill="Bash" slug="gnubash" />
                <SkillBadge skill="Git" slug="git" />
                <SkillBadge skill="GitHub" slug="github" />
                <SkillBadge skill="GitLab" slug="gitlab" />
            </div>
        </div>
    </div>
</section>
<section class="experience-section">
    <h2 class="section-title"><Briefcase size="1.5rem" aria-hidden="true" />Experience</h2>
    <div class="experience-list">
        <ExperienceItem
            title="Software Developer III"
            organization="Paycom"
            location="Irving, TX"
            dates="June 2024 - February 2026"
        >
            <div class="tech-stack">
                <span>PHP</span>
                <span>JavaScript</span>
                <span>React</span>
                <span>SQL</span>
            </div>

            <ul class="experience-details">
                <li>Led development and release of a critical new feature integrating I-9 and E-Verify employment verification into the onboarding process, securing contracts worth upwards of $3 million.</li>
                <li>Redesigned a legacy customer dashboard using React and a modern services architecture, enhancing usability and speed on a critical high-traffic page.</li>
                <li>Substantially reduced response times and improved job queue efficiency by optimizing several high-impact processes to run ~25x faster through parallelization.</li>
                <li>Ensured safe, high-quality releases by thoroughly validating new code through manual and unit testing.</li>
                <li>Partnered with customer support to rapidly diagnose and resolve customer-reported bugs and configuration issues.</li>
            </ul>
        </ExperienceItem>

        <ExperienceItem
            title="Applications Developer Intern"
            organization="Marathon Petroleum Corporation"
            location="San Antonio, TX"
            dates="August 2022 - December 2022"
        >
            <div class="tech-stack">
                <span>C#</span>
                <span>.NET</span>
            </div>

            <ul class="experience-details">
                <li>Led a team of interns to develop a new invoicing website using .NET Blazor, earning first place in a term-long hackathon.</li>
                <li>Built a webpage with .NET Blazor to aggregate customer credit limit data and generate formatted Excel reports, saving accounting teams dozens of hours each quarter.</li>
                <li>Enhanced an internal cost reporting platform by implementing key feature upgrades and resolving critical defects.</li>
                <li>Partnered with subject matter experts and analysts to ensure complete understanding of user requirements.</li>
            </ul>
        </ExperienceItem>

        <ExperienceItem
            title="Student Coordinator (Shift Supervisor)"
            organization="Texas A&M University - Help Desk Central"
            location="College Station, TX"
            dates="March 2021 - May 2024"
        >
            <ul class="experience-details">
                <li>Supervised 15-20 technicians and served as the primary escalation point in a high-volume IT support center.</li>
                <li>Designed and led training initiatives for new hires, improving onboarding efficiency and technical consistency.</li>
            </ul>
        </ExperienceItem>
    </div>
</section>
<section class="education-section">
    <h2 class="section-title"><GraduationCap size="1.5rem" aria-hidden="true" />Education</h2>
    <ExperienceItem
        title="Bachelor of Science in Computer Science"
        organization="Texas A&M University"
        location="College Station, TX"
        dates="Graduated May 2024"
    >
        <p>Graduated with a 3.826 GPA. I also have a minor in Engineering Project Management.</p>
    </ExperienceItem>
</section>

<style>
	.page-header {
		display: flex;
        gap: 1.5rem;
		align-items: baseline;
		justify-content: space-between;
		margin-bottom: 2rem;
	}

	.page-header p {
		margin: 0;
		font-size: 1.1rem;
		color: var(--muted-color);
	}

	.btn-download {
		display: inline-flex;
		gap: 0.5rem;
		align-items: center;
		padding: 0.75rem 1.25rem;
		font-size: 0.9rem;
		color: var(--text-negative-color);
		background: var(--accent-color);
		border-radius: 0.5rem;

		&:hover {
            text-decoration: none;
			opacity: 0.9;
		}
	}

	section {
		margin-bottom: 3rem;
	}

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

	.summary-section p {
		font-size: 1.1rem;
		line-height: 1.7;
	}

	.skills-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
	}

	.skill-group h3 {
		margin-bottom: 1rem;
	}

	.skill-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.experience-list {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

    .tech-stack {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }

    .tech-stack span {
        padding: 0.2rem 0.5rem;
        font-size: 0.75rem;
        color: var(--muted-color);
        background: var(--badge-bg-color);
        border-radius: 0.25rem;
    }

    .experience-details {
        padding: 0;
        list-style: none;
    }

    .experience-details li {
        position: relative;
        padding-left: 1.25rem;
        font-size: 0.95rem;
        line-height: 1.5;
        color: var(--text-color);
    }

    .experience-details li:not(:last-child) {
        margin-bottom: 0.5rem;
    }

    .experience-details li::before {
        position: absolute;
        left: 0;
        color: var(--accent-color);
        content: '•';
    }

	@media (max-width: 45rem) {
        .page-header {
            flex-direction: column;
            align-items: flex-start;
        }

		.skills-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
