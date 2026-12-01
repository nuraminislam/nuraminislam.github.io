import React, { useEffect, useRef, useState } from "react";
import { educationInfo, megaFooterInfo, socialMediaLinks, techStackGrid, journeyInfo, workExperiences, bigProjects, contactCTAInfo } from "./portfolio";
import "./Portfolio.css";

const github = socialMediaLinks.github;
const email = "mailto:" + socialMediaLinks.gmail;
const nav = [["Main", "main"], ["Work", "work"], ["Projects", "projects"], ["Contact", "contact"]];
const icons = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>,
  up: <path d="M6 18 18 6M8 6h10v10"/>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  moon: <path d="M20.8 13.4A9 9 0 0 1 10.6 3.2 9 9 0 1 0 20.8 13.4Z"/>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>,
  cap: <path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5"/>,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  linkedin: <path d="M5 9v10m0-14v.1M10 19V9m0 4c0-5 9-6 9 0v6"/>,
  brief: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 13h18"/></>
};
function Icon({ name }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}
const colors = ["mint", "violet", "amber", "sky"];
const projectMeta = [
  { id: "ornalika", title: "Ornalika", category: "E-commerce", mark: "O", tags: ["Storefront", "E-commerce"], url: "https://ornalika.com/" },
  { id: "girlss-roomm", title: "Girlss Roomm", category: "E-commerce", mark: "GR", tags: ["Storefront", "E-commerce"] },
  { id: "nextory", title: "Nextory", category: "Learning platform", mark: "N", tags: ["WordPress", "Tutor LMS", "Elementor"] }
];
const projectSources = ["Ornalika", "girlssroomm.com", "nextorybd.com"];
const projects = projectMeta.map((project, index) => {
  const item = bigProjects.projects.find(entry => entry.projectName === projectSources[index]);
  return { ...project, description: index === 0 ? "A jewellery storefront and brand project, from website development to visual identity and marketing." : item.projectDesc, url: project.url || item.footerLink[0].url };
});
const searchable = [
  ...projects.map(p => ({ title: p.title, detail: p.category, href: "#project-" + p.id })),
  ...[["Education", "Academic background", "education"], ["Technologies", "Development and tooling", "technologies"],
    ["Work", "Experience and expertise", "work"], ["Contact", "Email and links", "contact"]].map(([title, detail, id]) => ({ title, detail, href: "#" + id }))
];
const socials = [
  { label: "LinkedIn", icon: "linkedin", href: socialMediaLinks.linkedin },
  { label: "GitHub", icon: "code", href: github },
  { label: "Email", icon: "mail", href: email }
];
const technologies = [...new Set(["Next.js", "WordPress", "WooCommerce", "PHP", "Elementor", ...techStackGrid.cards[0].tags, ...techStackGrid.cards[1].tags, ...techStackGrid.cards[3].tags])];
const asset = value => typeof value === "string" ? value : value.default;

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("nur-portfolio-theme") === "light" ? "light" : "dark"; }
    catch (_) { return "dark"; }
  });
  const [active, setActive] = useState(window.location.hash || "#main");
  const [query, setQuery] = useState("");
  const dialog = useRef(null);
  const input = useRef(null);
  const opener = useRef(null);
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter(p => p.category === filter);
  const matches = searchable.filter(item => (item.title + " " + item.detail).toLowerCase().includes(query.trim().toLowerCase()));
  const openSearch = () => {
    if (!dialog.current || dialog.current.open) return;
    opener.current = document.activeElement;
    setQuery("");
    dialog.current.showModal();
    input.current.focus();
  };
  useEffect(() => {
    const hotkey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    const hash = () => setActive(window.location.hash || "#main");
    document.addEventListener("keydown", hotkey);
    window.addEventListener("hashchange", hash);
    return () => {
      document.removeEventListener("keydown", hotkey);
      window.removeEventListener("hashchange", hash);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#0a0a0b" : "#faf9f7");
    try { localStorage.setItem("nur-portfolio-theme", theme); } catch (_) {}
  }, [theme]);

  return (
    <div className="portfolio-shell" data-theme={theme}>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="portfolio-nav">
        <div className="nav-inner">
          <a className="monogram" href="#main" aria-label="Nur Amin, home">NA<span>.</span></a>
          <nav aria-label="Main navigation">
            {nav.map(([label, id]) => <a key={id} href={"#" + id} aria-current={active === "#" + id ? "location" : undefined}>{label}</a>)}
          </nav>
          <div className="nav-tools">
            <a className="tool desktop-tool" aria-label="GitHub" href={github}><Icon name="code"/></a>
            <button className="tool" type="button" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}><Icon name={theme === "dark" ? "sun" : "moon"}/></button>
            <button className="tool search-tool" type="button" aria-label="Search portfolio" onClick={openSearch}><Icon name="search"/><span>Search</span><kbd>Ctrl K</kbd></button>
          </div>
        </div>
      </header>

      <main className="portfolio-content" id="main" tabIndex="-1">
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro-left">
            <div className="portrait-ring"><img src={asset(megaFooterInfo.profilePic)} width="130" height="130" alt="Nur Amin"/></div>
            <div className="social-pill">
              {socials.map(link => <a key={link.label} href={link.href} aria-label={link.label}><Icon name={link.icon}/></a>)}
            </div>
            <a className="button contact-button" href="#contact"><Icon name="mail"/> Get in touch</a>
          </div>
          <div className="intro-text">
            <p className="eyebrow"><span className="status-dot"/> AVAILABLE FOR REMOTE ROLES</p>
            <h1 id="intro-title">Hello, I’m Nur Amin<span>.</span></h1>
            <p className="intro-role">Web Developer &amp; E-commerce Builder</p>
            <p className="lede">I build websites, storefronts, and learning platforms. My work combines responsive front-end development with WordPress and WooCommerce, and I’m studying Computer Science and Engineering at Southeast University.</p>
            <p className="location"><Icon name="pin"/> Dhaka, Bangladesh <span>·</span> Remote</p>
            <a className="text-link" href="#projects">Explore my work <Icon name="arrow"/></a>
          </div>
        </section>

        <section id="education" className="portfolio-section" aria-labelledby="education-title">
          <div className="section-heading"><h2 id="education-title">Education</h2><span className="section-index">01 / BACKGROUND</span></div>
          <div className="education-list">
            {educationInfo.schools.map((school, index) => (
              <article className="card education-card" key={school.duration}>
                <img src={asset(school.logo)} alt="" width="48" height="48" loading="lazy"/>
                <div className="education-copy"><h3>{school.schoolName}</h3><p><Icon name="cap"/> {["B.Sc. in Computer Science & Engineering", "Higher Secondary Certificate · Science", "Secondary School Certificate · Science"][index]}</p></div>
                <span className="date">{school.duration.replace(" - running", " – present")}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="technologies" className="portfolio-section" aria-labelledby="technologies-title">
          <div className="section-heading"><h2 id="technologies-title">Technologies</h2><span className="section-index">02 / TOOLKIT</span></div>
          <ul className="technology-list">{technologies.map((tech, index) => <li key={tech} className={colors[index % colors.length]}><span aria-hidden="true">◆</span>{tech}</li>)}</ul>
        </section>

        <section id="work" className="portfolio-section" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">Work &amp; experience</h2><span className="section-index">03 / EXPERIENCE</span></div>
          <div className="work-stack">
            <article className="card work-card">
              <span className="work-icon mint"><Icon name="brief"/></span>
              <div><p className="eyebrow quiet">CURRENT STUDIO</p><h3>Web Makar</h3><p>Websites, custom platforms and digital growth. Explore the studio’s published case studies for examples across education, e-commerce and agency websites.</p><a className="text-link" href="https://webmakar.com/case-studies">Studio case studies <Icon name="up"/></a></div>
            </article>
            <article className="card work-card">
              <span className="work-icon violet"><Icon name="code"/></span>
              <div><p className="eyebrow quiet">DEVELOPMENT &amp; OPERATIONS</p><h3>Web Makeer</h3><p>Past work in WordPress development and agency operations.</p><a className="text-link" href={socialMediaLinks.linkedin}>View experience on LinkedIn <Icon name="up"/></a></div>
            </article>
            <div className="card detail-card">
              <details><summary>Areas of expertise</summary><ul>{workExperiences.experience.map(item => <li key={item.id}><strong>{item.title}:</strong> {item.desc}</li>)}</ul></details>
              <details><summary>Career timeline</summary><ul>{journeyInfo.milestones.map(item => <li key={item.title}><strong>{item.year} · {item.title}</strong></li>)}</ul></details>
            </div>
          </div>
        </section>

        <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
          <div className="section-heading"><h2 id="projects-title">Projects</h2><span className="section-index">04 / SELECTED WORK</span></div>
          <div className="project-filters" aria-label="Filter projects">
            {["All", "E-commerce", "Learning platform"].map(key => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>{key}</button>)}
          </div>
          <div className="project-grid">
            {visible.map((item) => (
              <article className="card project-card" id={"project-" + item.id} key={item.id}>
                <div className={"project-art " + (item.mark === "O" ? "art-gold" : item.mark === "GR" ? "art-plum" : "art-blue")} aria-hidden="true"><span>{item.mark}</span></div>
                <div className="project-copy"><p className="eyebrow quiet">{item.category}</p><h3>{item.title}</h3><p>{item.description}</p>
                  <ul className="project-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
                  <a className="text-link" href={item.url}>Visit {item.title} <Icon name="up"/></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-section" aria-labelledby="opensource-title">
          <div className="section-heading"><h2 id="opensource-title">GitHub</h2><span className="section-index">05 / OPEN SOURCE</span></div>
          <article className="card work-card"><span className="work-icon mint"><Icon name="code"/></span><div><h3>@nuraminislam</h3><p>Browse public repositories, practice projects, and experiments.</p><a className="text-link" href={github + "?tab=repositories"}>Explore repositories <Icon name="up"/></a></div></article>
        </section>

        <section id="contact" className="portfolio-section" aria-labelledby="contact-title">
          <div className="card contact-card">
            <p className="eyebrow"><span className="status-dot"/> OPEN TO REMOTE OPPORTUNITIES</p>
            <h2 id="contact-title">Let’s talk.</h2>
            <p>Have a role or a project in mind? Tell me what you’re building.</p>
            <div className="contact-actions"><a className="button primary-button" href={email}><Icon name="mail"/> Email me</a><a className="button" href={contactCTAInfo.btn2Link}>Schedule a call <Icon name="up"/></a></div>
          </div>
        </section>
      </main>
      <footer className="portfolio-footer">
        <div><a className="monogram" href="#main">NA<span>.</span></a><p>© {new Date().getFullYear()} Nur Amin</p></div>
        <a className="text-link" href="#main">Back to top <Icon name="up"/></a>
      </footer>
      <dialog ref={dialog} className="search-dialog" aria-labelledby="search-title" onClose={() => { if (opener.current) opener.current.focus({ preventScroll: true }); }}>
        <div className="search-header"><h2 id="search-title">Search portfolio</h2><button type="button" className="tool" aria-label="Close search" onClick={() => dialog.current.close()}>×</button></div>
        <label className="search-field"><Icon name="search"/><span className="visually-hidden">Search sections and projects</span><input ref={input} value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a project or section…" /></label>
        <ul className="search-results">{matches.map(item => <li key={item.title}><a href={item.href} onClick={() => { if (item.href.startsWith("#project-")) setFilter("All"); dialog.current.close(); }}><span>{item.title}<small>{item.detail}</small></span><Icon name="arrow"/></a></li>)}</ul>
        {!matches.length && <p className="no-results" role="status">No matching projects or sections.</p>}
      </dialog>
    </div>
  );
}
