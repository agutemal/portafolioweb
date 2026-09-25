import { useEffect, useRef, useState } from 'react';
import { portfolio, technologies, type Project } from './data/portfolio';
import './App.css';
const sections = [['inicio', 'Inicio'], ['sobre-mi', 'Sobre mí'], ['tecnologias', 'Tecnologías'], ['proyectos', 'Proyectos'], ['contacto', 'Contacto']] as const;
const Arrow = () => <span aria-hidden="true">↗</span>;
function ProjectCard({ project }: {
    project: Project;
}) {
    return <article className="technology-card"><h3>{project.title}</h3><p>{project.description}</p><ul className="tags">{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>{project.url && <a className="project-link" href={project.url}>Ver proyecto <Arrow /></a>}</article>;
}
function App() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState('inicio');
    const menuButton = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        document.title = `${portfolio.name} | Full Stack .NET`;
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries)
                if (entry.isIntersecting)
                    setActive(entry.target.id);
        }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
        document.querySelectorAll('main > section').forEach(section => observer.observe(section));
        return () => observer.disconnect();
    }, []);
    const contacts = [
        { label: 'Correo electrónico', href: portfolio.contact.email ? `mailto:${portfolio.contact.email}` : null, symbol: '@' },
        { label: 'GitHub', href: portfolio.contact.github, symbol: '</>' },
        { label: 'LinkedIn', href: portfolio.contact.linkedin, symbol: 'in' },
        { label: 'Descargar CV', href: portfolio.contact.cv, symbol: '↓' },
    ];
    return <>
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <header className="site-header" onKeyDown={event => {
            if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false);
                menuButton.current?.focus();
            }
        }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget))
        setMenuOpen(false); }}>
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label={`${portfolio.name}, inicio`} onClick={() => setMenuOpen(false)}><span className="brand-mark" aria-hidden="true">&lt;/&gt;</span><span>{portfolio.name}<span className="brand-dot">.</span></span></a>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Cerrar' : 'Menú'} <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button>
        <nav id="main-menu" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Navegación principal">{sections.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => { setMenuOpen(false); setActive(id); }}>{label}{id === 'contacto' && <Arrow />}</a>)}</nav>
      </div>
    </header>
    <main id="contenido" tabIndex={-1}>
      <section id="inicio" className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow"><span className="small-line"/> PORTAFOLIO PROFESIONAL</p><p className="greeting">Hola, soy {portfolio.name}</p><h1 id="hero-title">Ingeniero de Software <span className="title-divider">| </span><span className="accent">Full Stack .NET</span></h1><p className="hero-description">{portfolio.introduction}</p><div className="hero-actions"><a className="button primary" href="#proyectos">Explorar proyectos <span aria-hidden="true">→</span></a><a className="button secondary" href="#contacto">Hablemos <Arrow /></a></div><p className="hero-note">Software con propósito. Soluciones con sentido.</p></div>
        <div className="architecture" aria-label="Enfoque full stack: interfaz, lógica y datos"><div className="architecture-top"><span className="window-dots" aria-hidden="true">● ● ●</span><span>una idea → una solución</span></div><div className="architecture-content"><p className="mono-label">EL ENFOQUE / FULL STACK</p>{[
            ['</>', '01 / INTERFAZ', 'Experiencias claras', 'React · TypeScript · Angular'],
            ['{ }', '02 / LÓGICA', 'Soluciones bien estructuradas', 'C# · ASP.NET Core'],
            ['▤', '03 / DATOS', 'La base de cada solución', 'SQL Server'],
        ].map(([symbol, label, title, text]) => <div className="layer" key={label}><span className="layer-icon" aria-hidden="true">{symbol}</span><div><span className="layer-label">{label}</span><strong>{title}</strong><p>{text}</p></div><span className="layer-plus" aria-hidden="true">+</span></div>)}</div><div className="architecture-bottom"><span aria-hidden="true">↳</span> De la interfaz a los datos.</div></div>
        <a className="scroll-link" href="#sobre-mi"><span aria-hidden="true">↓</span> Conoce un poco más</a>
      </section>
      <section id="sobre-mi" className="about section" aria-labelledby="about-title"><div className="container split-section"><div><p className="eyebrow">01 / SOBRE MÍ</p><h2 id="about-title">El software empieza<br />con un problema real.</h2></div><div className="about-copy">{portfolio.showDraftLabel && <span className="draft-label">Texto provisional · por personalizar</span>}<p>{portfolio.about}</p><p className="muted">{portfolio.approach}</p></div></div></section>
      <section id="tecnologias" className="section container" aria-labelledby="tech-title"><div className="section-heading"><div><p className="eyebrow">02 / TECNOLOGÍAS</p><h2 id="tech-title">Un enfoque de extremo a extremo.</h2></div><p>Interfaz, backend y herramientas<br />para construir soluciones.</p></div><div className="technology-grid">{technologies.map((group, index) => <article className="technology-card" key={group.title}><div className="card-top"><span className="tech-symbol" aria-hidden="true">{['</>', '{ }', '⌘'][index]}</span><span className="card-number">0{index + 1}</span></div><h3>{group.title}</h3><p>{group.description}</p><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
      <section id="proyectos" className="section projects-section" aria-labelledby="projects-title"><div className="container"><div className="section-heading"><div><p className="eyebrow">03 / PROYECTOS</p><h2 id="projects-title">Ideas llevadas al código.</h2></div>{!portfolio.projects.length && <span className="section-note">Un espacio en construcción</span>}</div>{portfolio.projects.length ? <div className="technology-grid">{portfolio.projects.map(project => <ProjectCard key={project.id} project={project}/>)}</div> : <div className="empty-projects"><div className="empty-icon" aria-hidden="true">&lt;/&gt;</div><span className="mono-label">LO QUE VIENE</span><h3>Próximamente compartiré mis proyectos</h3><p>Este espacio reunirá los proyectos, las decisiones técnicas<br className="desktop-break"/> y lo aprendido durante su desarrollo.</p><span className="empty-rule" aria-hidden="true"/></div>}</div></section>
      <section id="contacto" className="section container" aria-labelledby="contact-title"><div className="contact-panel"><div><p className="eyebrow">04 / CONTACTO</p><h2 id="contact-title">Toda buena solución<br />empieza conversando<span>.</span></h2><p>{portfolio.contactDescription}</p></div><div className="contact-list">{contacts.map(contact => contact.href ? <a className="contact-row" key={contact.label} href={contact.href} download={contact.label === 'Descargar CV' || undefined}><span className="contact-symbol" aria-hidden="true">{contact.symbol}</span><span>{contact.label}</span><Arrow /></a> : <div className="contact-row unavailable" key={contact.label}><span className="contact-symbol" aria-hidden="true">{contact.symbol}</span><span>{contact.label}</span><small>{contact.label === 'Descargar CV' ? 'Próximamente' : 'Por configurar'}</small></div>)}</div></div></section>
    </main>
    <footer className="container footer"><p>© {new Date().getFullYear()} {portfolio.name}</p><p>Hecho con React, TypeScript y atención al detalle.</p><a href="#inicio">Volver arriba <span aria-hidden="true">↑</span></a></footer>
  </>;
}
export default App;
