import { useEffect, useState } from "react";
import { PROJECTS } from "../constants/projects";
import {
  EMAIL,
  GITHUB_LINK,
  GITHUB_PROJECT_LINK,
  LINKEDIN_LINK,
  LOCATION,
} from "../constants/links";
import "./academic.css";

const asset = (path: string) => `${process.env.PUBLIC_URL}${path}`;

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "beyond", label: "Beyond" },
];

const ROLES: {
  company: string;
  href?: string;
  logo: string;
  padded?: boolean;
  dates: string;
  place: string;
  title: string;
}[] = [
  {
    company: "Meta Reality Labs x Illinois",
    href: "https://www.meta.com",
    logo: asset("/icons/organizations/meta.svg"),
    padded: true,
    dates: "May 2027 — Aug 2027",
    place: "Urbana, Illinois, United States",
    title: "Technical Product Management Intern, AI Wearable Tech",
  },
  {
    company: "Rivian and Volkswagen Group Technologies",
    href: "https://rivianvw.tech",
    logo: asset("/icons/organizations/rv-tech.png"),
    padded: true,
    dates: "May 2026 — Aug 2026",
    place: "Palo Alto, California, United States",
    title: "Software Engineering Intern, Connected Systems Telematics",
  },
  {
    company: "Amazon",
    href: "https://www.amazon.com",
    logo: asset("/icons/organizations/amazon.png"),
    padded: true,
    dates: "May 2025 — Aug 2025",
    place: "Chicago, Illinois, United States",
    title: "Software Engineering Intern, Conversational AI",
  },
  {
    company: "LinkedIn / Headstarter",
    href: "https://www.linkedin.com",
    logo: asset("/icons/organizations/linkedin.svg"),
    padded: true,
    dates: "May 2024 — Aug 2024",
    place: "New York City, New York, United States",
    title: "Software Engineering Fellow, Search & Recommendations",
  },
];

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.04 1.53 1.04.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.9-1.3 2.74-1.03 2.74-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.84-2.1 3.79-2.1 4.05 0 4.8 2.67 4.8 6.14V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z" />
    </svg>
  );
}

function Spark() {
  return (
    <svg className="spark" viewBox="0 0 160 72" aria-hidden="true">
      <path className="spark-line" d="M18 50 L48 28 L78 40 L112 16" />
      <path className="spark-line" d="M48 28 L62 14" />
      <circle className="spark-star" cx="18" cy="50" r="2.2" />
      <circle className="spark-star" cx="48" cy="28" r="2.4" />
      <circle className="spark-star" cx="78" cy="40" r="2" />
      <circle className="spark-star" cx="112" cy="16" r="2.6" />
      <circle className="spark-star" cx="62" cy="14" r="1.6" />
      <circle className="spark-star" cx="136" cy="34" r="1.3" opacity="0.7" />
    </svg>
  );
}

const Home: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");
  const [filter, setFilter] = useState<"all" | "flagship">("all");
  const [openTldr, setOpenTldr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [portraitOk, setPortraitOk] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const img = new Image();
    img.onload = () => setPortraitOk(true);
    img.src = asset("/images/aarav.jpg");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      let next = "";
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 120) next = section.id;
      }
      setCurrent(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="academic">
      <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
        <div className="topbar-inner">
          <a className="brand" href="#top">
            <img src={asset("/images/mark.svg")} alt="" />
            <span className="brand-name">Aarav Mittal</span>
          </a>
          <nav className="topnav" aria-label="Sections">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={current === section.id ? "is-current" : undefined}
              >
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="page" id="top">
        <section className="hero">
          <div className="hero-text">
            <div className="hero-title">
              <div>
                <h1 className="hero-name">Aarav Mittal</h1>
                <p className="hero-place">{LOCATION}</p>
              </div>
              <Spark />
            </div>

            <p className="hero-bio">
              I am a student in Computer Science, Electrical Engineering, and
              Technology Entrepreneurship at UIUC. I will finish with an M.S. in
              Computer Science, AI focus, in 2029.
            </p>
            <p className="hero-bio">
              My interests lie broadly in software engineering and artificial
              intelligence.
            </p>

            <ul className="hero-links">
              <li>
                <button
                  type="button"
                  className={`hero-email${copied ? " is-copied" : ""}`}
                  onClick={copyEmail}
                  aria-label={`Copy email address: ${EMAIL}`}
                >
                  <MailIcon />
                  Email
                  <span className="email-tip" role="status">
                    {copied ? "Copied" : EMAIL}
                  </span>
                </button>
              </li>
              <li>
                <a href={GITHUB_LINK} target="_blank" rel="noreferrer">
                  <GitHubIcon />
                  GitHub
                </a>
              </li>
              <li>
                <a href={LINKEDIN_LINK} target="_blank" rel="noreferrer">
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          <figure className="hero-portrait">
            <div className="frame">
              {portraitOk ? (
                <img
                  src={asset("/images/aarav.jpg")}
                  alt="Aarav Mittal"
                  onError={() => setPortraitOk(false)}
                />
              ) : (
                <span aria-hidden="true">AM</span>
              )}
            </div>
          </figure>
        </section>

        <section className="section" id="work">
          <div className="section-rail">
            <span className="section-num">01</span>
            <h2>Work</h2>
          </div>
          <div className="section-body">
            <div className="filters">
              <button
                type="button"
                className={`filter${filter === "all" ? " is-active" : ""}`}
                onClick={() => setFilter("all")}
              >
                Show all
              </button>
              <button
                type="button"
                className={`filter${filter === "flagship" ? " is-active" : ""}`}
                onClick={() => setFilter("flagship")}
              >
                Show flagship
              </button>
              <span className="filters-note">Stubs — replace with real projects</span>
            </div>

            {PROJECTS.map((project, index) => {
              const flagship = index === 0;
              const hidden = filter === "flagship" && !flagship;
              const open = openTldr === project.id;
              return (
                <article
                  key={project.id}
                  className={`pub${hidden ? " is-hidden" : ""}`}
                >
                  <div className="pub-media" aria-hidden="true">
                    <span>Image stub</span>
                  </div>
                  <div className="pub-text">
                    <div className="pub-meta">
                      <span className="venue is-stub">Stub</span>
                      <span className="topic">
                        {flagship ? "Flagship" : project.organization}
                      </span>
                      <button
                        type="button"
                        className={`tldr-btn${open ? " is-open" : ""}`}
                        aria-expanded={open}
                        onClick={() => setOpenTldr(open ? null : project.id)}
                      >
                        TL;DR
                      </button>
                    </div>
                    <h3 className="pub-title">{project.displayTitle}</h3>
                    <p className="pub-authors">
                      {project.skills.map((skill) => skill.name).join(" · ")}
                    </p>
                    {open && (
                      <p className="pub-tldr">
                        {project.mainDescription[0]} Swap this card for the real
                        write-up, image, and links.
                      </p>
                    )}
                    <div className="pub-links">
                      <span className="soon">Website, paper, and code coming soon</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-rail">
            <span className="section-num">02</span>
            <h2>Experience</h2>
          </div>
          <div className="section-body">
            <div className="exp-list">
              {ROLES.map((role) => (
                <article key={role.company} className="exp-item">
                  <div
                    className={`exp-logo${role.padded ? " exp-logo--padded" : ""}`}
                  >
                    <img src={role.logo} alt="" />
                  </div>
                  <div className="exp-text">
                    <div className="pub-meta">
                      <span className="venue">{role.dates}</span>
                      <span className="topic">{role.place}</span>
                    </div>
                    <h3 className="exp-title">
                      {role.href ? (
                        <a href={role.href} target="_blank" rel="noreferrer">
                          {role.company}
                        </a>
                      ) : (
                        role.company
                      )}
                    </h3>
                    <p className="exp-mentor">{role.title}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="beyond">
          <div className="section-rail">
            <span className="section-num">03</span>
            <h2>Beyond</h2>
          </div>
          <div className="section-body">
            <ul className="leaf-list">
              <li>
                Longer term I'm aiming at product and P&amp;L leadership at
                technology companies, with a side interest in early-stage tech
                investing and technology-focused banking.
              </li>
              <li>
                Alongside UIUC, I'm working through MIT's MicroMasters in
                Technology &amp; Operational Systems — supply chain,
                manufacturing, and the economics around them.
              </li>
              <li>
                Stub — add a line here for something outside of work: a student
                org, a hobby, or a side project.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {year} Aarav Mittal</span>
        <a href={GITHUB_PROJECT_LINK} target="_blank" rel="noreferrer">
          Source on GitHub
        </a>
      </footer>
    </div>
  );
};

export default Home;
