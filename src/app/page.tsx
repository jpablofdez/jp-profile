import { DigitalTwinChat } from "@/components/digital-twin-chat";
import {
  certifications,
  focusAreas,
  journey,
  portfolioProjects,
  skillGroups,
} from "@/lib/profile-data";

export default function Home() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="shell header-row">
          <p className="brand-name">Juan Pablo Fernandez Delgado</p>
          <nav className="site-nav" aria-label="Sections">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#journey" className="nav-link">
              Career Journey
            </a>
            <a href="#portfolio" className="nav-link">
              Portfolio
            </a>
            <a href="#digital-twin" className="nav-link">
              AI Twin
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="shell">
        <section className="hero">
          <div className="hero-main">
            <p className="hero-role">
              AI &amp; Cloud Solutions Architect | DevOps | Security &amp; IAM
            </p>
            <h1 className="hero-title">
              Enterprise-grade delivery with an engineering edge.
            </h1>
            <p className="hero-copy">
              I design and operate secure cloud platforms, automation systems, and
              identity workflows that scale. With 15+ years in software and
              infrastructure, I build for reliability, performance, and measurable
              business impact.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary">
                Connect
              </a>
              <a
                href="/profile.pdf"
                className="btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                Download CV
              </a>
            </div>
          </div>

          <ol className="layer-stack" aria-label="Focus areas">
            {focusAreas.map((area, index) => (
              <li
                key={area}
                className="layer"
                style={{ ["--i" as string]: index }}
              >
                <span className="layer-port" aria-hidden="true" />
                {area}
              </li>
            ))}
          </ol>

          <dl className="metrics">
            <div className="metric">
              <dt className="metric-label">Years of experience</dt>
              <dd className="metric-value">15+</dd>
            </div>
            <div className="metric">
              <dt className="metric-label">Manual ops reduction</dt>
              <dd className="metric-value">40%</dd>
            </div>
            <div className="metric">
              <dt className="metric-label">Service uptime delivered</dt>
              <dd className="metric-value">99.9%</dd>
            </div>
          </dl>
        </section>

        <section id="about" className="spec">
          <p className="spec-label">About Me</p>
          <div className="spec-body">
            <h2 className="spec-title">
              Engineer mindset. Platform execution. Business outcomes.
            </h2>
            <div className="two-col">
              <p className="prose">
                I am a Cloud Software Engineer from Escazu, Costa Rica, focused on
                building secure and scalable systems on Google Cloud Platform. My
                core strengths are infrastructure automation, incident response,
                and identity lifecycle management.
              </p>
              <p className="prose">
                I work at the intersection of DevOps, data, and enterprise
                security. From CI/CD pipelines to IAM orchestration, I prioritize
                maintainability and speed without compromising compliance.
              </p>
            </div>
          </div>
        </section>

        <section id="journey" className="spec">
          <p className="spec-label">Career Journey</p>
          <div className="spec-body">
            <h2 className="spec-title">
              From enterprise application engineering to cloud reliability
              leadership.
            </h2>
            <ol className="timeline">
              {journey.map((item) => (
                <li key={`${item.period}-${item.role}`} className="timeline-item">
                  <p className="timeline-period">{item.period}</p>
                  <div>
                    <h3 className="timeline-role">
                      {item.role} <span>@ {item.company}</span>
                    </h3>
                    <p className="prose">{item.summary}</p>
                    <ul className="impact-list">
                      {item.impact.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="spec">
          <p className="spec-label">Capabilities</p>
          <div className="spec-body">
            <h2 className="spec-title">
              Technical stack built for modern enterprise operations.
            </h2>
            <dl className="skill-grid">
              {skillGroups.map((group) => (
                <div key={group.title} className="skill-row">
                  <dt>{group.title}</dt>
                  <dd>{group.items}</dd>
                </div>
              ))}
            </dl>
            <div className="certs">
              <h3 className="sub-title">Certifications</h3>
              <ul className="cert-list">
                {certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="portfolio" className="spec">
          <p className="spec-label">Portfolio — AI-Assisted Engineering</p>
          <div className="spec-body">
            <h2 className="spec-title">
              Full-stack products built with AI-assisted development.
            </h2>
            <p className="prose prose-lead">
              These projects were created through AI-assisted engineering
              — leveraging AI tools like Claude, Cursor, and prompt-driven
              workflows to rapidly prototype, iterate, and ship production-ready
              web applications. Each project demonstrates end-to-end delivery:
              from concept to deployment on modern edge platforms.
            </p>
            <div className="project-grid">
              {portfolioProjects.map((project) => (
                <article key={project.title} className="project">
                  <p className="project-platform">{project.platform}</p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <p className="project-tech">{project.tech.join(", ")}</p>
                  <a
                    href={project.url}
                    className="project-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Live Project →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <DigitalTwinChat />

        <section id="contact" className="spec">
          <p className="spec-label">Contact</p>
          <div className="spec-body">
            <h2 className="spec-title">
              Let&apos;s build reliable, secure cloud systems.
            </h2>
            <div className="contact-list">
              <a className="contact-link" href="mailto:jpablofdez@gmail.com">
                jpablofdez@gmail.com
              </a>
              <a className="contact-link" href="tel:+50688754611">
                +506 8875-4611
              </a>
              <a className="contact-link" href="tel:+50622284379">
                +506 2228-4379
              </a>
              <p className="contact-link">Escazu, Costa Rica</p>
            </div>
          </div>
        </section>

        <footer className="site-footer">
          <p>
            Juan Pablo Fernandez Delgado | AI &amp; Cloud Solutions Architect | DevOps
            Engineer
          </p>
        </footer>
      </main>
    </div>
  );
}
