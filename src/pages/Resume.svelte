<script>
	import { Briefcase, GraduationCap, Code, User, FilePdf } from 'phosphor-svelte';
	import SkillBadge from "../components/SkillBadge.svelte";
	import ExperienceItem from "../components/ExperienceItem.svelte";
</script>

<div class="container">
	<header class="resume-header">
		<div class="header-content">
			<h1 class="page-title">Resume</h1>
			<p class="subtitle">A brief overview of my professional experience and skills.</p>
		</div>
		<div class="cv-downloads">
			<a href="/Resume.pdf" target="_blank" class="btn-download">
				<FilePdf size={20} />
				View PDF
			</a>
		</div>
	</header>

	<section class="summary-section">
		<h2 class="section-title"><User size={24} aria-hidden="true" />Summary</h2>
		<div class="summary-text">
			<p>
				Software Developer with 2+ years of experience shipping production web applications. Experienced
				across the full stack with a focus on performance, reliability, and clean system design. Passionate
				about building things people users love to use.
			</p>
		</div>
	</section>

	<section class="skills-section">
		<h2 class="section-title"><Code size={24} aria-hidden="true" />Skills</h2>
		<div class="skills-grid">
			<div class="skill-group">
				<h3>Languages</h3>
				<div class="tags">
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
				<div class="tags">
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
		<h2 class="section-title"><Briefcase size={24} aria-hidden="true" />Experience</h2>
		<div class="resume-list">
			<ExperienceItem
				title="Software Developer III"
				company="Paycom"
				location="Irving, TX"
				dates="June 2024 - February 2026"
			>
				<div class="tech-stack">
					<span class="tech-tag">PHP</span>
					<span class="tech-tag">JavaScript</span>
					<span class="tech-tag">React</span>
					<span class="tech-tag">SQL</span>
				</div>

				<ul class="resume-points">
					<li>Led development and release of a critical new feature integrating I-9 and E-Verify employment verification into the onboarding process, securing contracts worth upwards of $3 million.</li>
					<li>Redesigned a legacy customer dashboard using React and a modern services architecture, enhancing usability and speed on a critical high-traffic page.</li>
					<li>Substantially reduced response times and improved job queue efficiency by optimizing several high-impact processes to run ~25x faster through parallelization.</li>
					<li>Ensured safe, high-quality releases by thoroughly validating new code through manual and unit testing.</li>
					<li>Partnered with customer support to rapidly diagnose and resolve customer-reported bugs and configuration issues.</li>
				</ul>
			</ExperienceItem>

			<ExperienceItem
				title="Applications Developer Intern"
				company="Marathon Petroleum Company"
				location="San Antonio, TX"
				dates="August 2022 - December 2022"
			>
				<div class="tech-stack">
					<span class="tech-tag">C#</span>
					<span class="tech-tag">.NET</span>
				</div>

				<ul class="resume-points">
					<li>Led a team of interns to develop a new invoicing website using .NET Blazor, earning first place in a term-long hackathon.</li>
					<li>Built a webpage with .NET Blazor to aggregate customer credit limit data and generate formatted Excel reports, saving accounting teams dozens of hours each quarter.</li>
					<li>Enhanced an internal cost reporting platform by implementing key feature upgrades and resolving critical defects.</li>
					<li>Partnered with subject matter experts and analysts to ensure complete understanding of user requirements.</li>
				</ul>
			</ExperienceItem>

			<ExperienceItem
				title="Student Coordinator (Shift Supervisor)"
				company="Texas A&M University - Help Desk Central"
				location="College Station, TX"
				dates="March 2021 - May 2024"
			>
				<ul class="resume-points">
					<li>Supervised 15-20 technicians and served as the primary escalation point in a high-volume IT support center.</li>
					<li>Designed and led training initiatives for new hires, improving onboarding efficiency and technical consistency.</li>
				</ul>
			</ExperienceItem>
		</div>
	</section>

	<section class="education-section">
		<h2 class="section-title"><GraduationCap size={24} aria-hidden="true" />Education</h2>
		<div class="resume-item">
			<div class="resume-item-header">
				<h3 class="institution">Texas A&M University</h3>
				<span class="dates">Graduated May 2024</span>
			</div>
			<p class="degree">Bachelor of Science in Computer Science</p>
			<div class="edu-meta">
				<span>Engineering Project Management</span>
				<span class="separator">•</span>
				<span>GPA: 3.826</span>
				<span class="separator">•</span>
				<span>College Station, TX</span>
			</div>
		</div>
	</section>
</div>

<style>
	.resume-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 2rem;
	}

	.subtitle {
		font-size: 1.1rem;
		color: var(--muted-color);
		margin: 0;
	}

	.cv-downloads {
		display: flex;
		gap: 1rem;
	}

	.btn-download {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		background: var(--accent-color);
		color: white;
		padding: 0.75rem 1.25rem;
		border-radius: 0.5rem;
		font-weight: 500;
		font-size: 0.9rem;
		text-decoration: none;
		transition: opacity 0.2s ease;
	}

	.btn-download:hover {
		opacity: 0.9;
		color: white;
		text-decoration: none;
	}

	.btn-download.outline {
		background: transparent;
		border: 1px solid var(--accent-color);
		color: var(--accent-color);
	}

	.section-title {
		display: flex;
		position: relative;
		padding-bottom: calc(0.5rem + 2px);
		margin-bottom: 1rem;
		font-size: 2rem;
	}

	.section-title :global(svg) {
		color: var(--accent-color);
		align-self: center;
		flex-shrink: 0;
		margin-right: 0.5rem;
	}

	.section-title::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 2.5rem;
		height: 2px;
		background: rgba(0, 0, 0, 0.2);
	}

	.skills-section, .experience-section, .education-section, .summary-section {
		margin-bottom: 3rem;
	}

	.summary-text {
		font-size: 1.1rem;
		line-height: 1.7;
		color: var(--text-color);
	}

	.skills-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
	}

	.skill-group h3 {
		font-size: 1.5rem;
		margin-bottom: 1rem;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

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

	.skill-icon {
		width: 1rem;
		height: 1rem;
		background-color: currentColor;
		-webkit-mask-image: var(--icon-url);
		mask-image: var(--icon-url);
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-size: contain;
		mask-size: contain;
		display: inline-block;
		opacity: 0.9;
	}

	.resume-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.resume-item {
		padding: 1.5rem;
		margin: 0 -1.5rem;
		position: relative;
	}

	.education-section > .resume-item {
		padding-top: 0;
	}

	.education-section > .resume-item {
		transition: background-color 0.2s ease, opacity 0.2s ease;
	}

	.education-section > .resume-item:hover {
		background-color: rgba(0, 0, 0, 0.03);
		opacity: 0.9;
		border-radius: 8px;
	}

	.resume-item:not(:last-child)::after {
		content: '';
		position: absolute;
		bottom: -0.5rem;
		left: 0;
		right: 0;
		height: 1px;
		background: rgba(0, 0, 0, 0.05);
	}

	.resume-list > :global(*:last-child) {
		padding-bottom: 0;
	}

	.resume-item-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 0.5rem;
		gap: 1rem;
	}

	.institution {
		font-size: 1.5rem;
		margin-bottom: 0;
	}

	.dates {
		font-size: 0.9rem;
		color: var(--muted-color);
		font-weight: 500;
		white-space: nowrap;
	}

	.tech-stack {
		display: flex;
		gap: 0.5rem;
		flex-wrap: wrap;
		margin-bottom: 1rem;
	}

	.tech-tag {
		font-size: 0.75rem;
		color: var(--muted-color);
		font-weight: 500;
		background: rgba(0, 0, 0, 0.05);
		padding: 0.2rem 0.5rem;
		border-radius: 4px;
	}

	.resume-points {
		list-style: none;
	}

	.resume-points li {
		position: relative;
		padding-left: 1.25rem;
		margin-bottom: 0.5rem;
		color: var(--text-color);
		font-size: 0.95rem;
		line-height: 1.5;
	}

	.resume-points li::before {
		content: '•';
		position: absolute;
		left: 0;
		color: var(--accent-color);
	}

	.degree {
		font-size: 1.1rem;
		font-weight: 600;
		margin-bottom: 0.25rem;
	}

	.edu-meta {
		color: var(--muted-color);
		font-size: 0.95rem;
		display: flex;
		gap: 0.5rem;
		align-items: center;
	}

	.edu-meta .separator {
		opacity: 0.5;
	}

	@media (max-width: 800px) {
		.resume-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 1.5rem;
		}

		.skills-grid {
			grid-template-columns: 1fr;
		}

		.cv-downloads {
			flex-direction: column;
			width: 100%;
		}

		.edu-meta {
			flex-wrap: wrap;
		}
	}

	@media (max-width: 600px) {
		.resume-item-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.25rem;
		}

		.institution, .skill-group h3 {
			font-size: 1.25rem;
		}
	}
</style>
