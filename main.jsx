import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom'
import './styles.css'

const EMAIL = 'karolsilvaguimaraes00@gmail.com'

const skills = [
  { name: 'Jogos CapiGames', type: 'Projetos', level: 'Avançado', icon: '✳', href: 'https://www.capigames.com.br/' },
  { name: 'JavaScript', type: 'Linguagem', level: 'Básico', icon: 'JS' },
  { name: 'HTML & CSS', type: 'Base web', level: 'Avançado', icon: '</>' },
  { name: 'React', type: 'Front-end', level: 'Em prática', icon: '⚛' },
  { name: 'Git', type: 'Ferramenta', level: 'Básico', icon: '⌘' },
  { name: 'MySQL', type: 'Banco de dados', level: 'Intermediário', icon: '◆' },
]

const projects = [
  { title: 'Solativa', category: 'web', year: '2024', description: 'Projeto desenvolvido para praticar a criação de uma experiência web completa e funcional.', tags: ['HTML', 'CSS', 'JavaScript'], accent: 'lime', href: 'https://github.com/guimaraeskarol/Solativa-2024' },
  { title: "Buteku's", category: 'web', year: '2024', description: 'Aplicação desenvolvida como projeto prático, conectando interface, organização de conteúdo e programação.', tags: ['JavaScript', 'Web', 'Git'], accent: 'blue', href: 'https://github.com/guimaraeskarol/buteku_s-2024' },
  { title: 'Fila Fácil', category: 'web', year: '2024', description: 'Projeto pensado para exercitar lógica, desenvolvimento de interfaces e resolução de problemas do dia a dia.', tags: ['React', 'CSS', 'UX'], accent: 'orange', href: 'https://github.com/guimaraeskarol/filafacil' },
]

function Mark() { return <span className="mark" aria-hidden="true"><span /></span> }

function Header() {
  return <header className="site-header"><Link to="/" className="brand"><Mark /><span>karol<span className="brand-dot">.</span>dev</span></Link><nav className="nav"><NavLink to="/" end>Início</NavLink><NavLink to="/projetos">Projetos <span className="nav-count">03</span></NavLink><NavLink to="/contato">Contato</NavLink></nav></header>
}

function Footer() { return <footer className="footer"><span>© 2026 Karol Silva Guimarães</span><span>Feito com curiosidade + React</span><span className="footer-top">São José do Rio Preto <b>↑</b></span></footer> }

function SectionLabel({ number, children }) { return <div className="section-label"><span>{number}</span><span>{children}</span></div> }

function ProfileArt() { return <div className="profile-art"><img className="profile-image" src="/karol-profile.webp" alt="Foto de perfil de Karol Silva Guimarães" /></div> }

function Home() {
  return <><main className="home"><section className="hero"><div className="hero-copy"><p className="eyebrow"><span>01</span> estudante · desenvolvedora em formação</p><h1>Ideias que<br /><em>ganham forma.</em></h1><p className="hero-description">Eu sou Karol, uma pessoa curiosa construindo experiências digitais com código, cuidado e vontade de fazer diferente.</p><div className="hero-actions"><Link className="button button-dark" to="/projetos">ver projetos <span>↗</span></Link><a className="text-link" href="#sobre">mais sobre mim <span>↓</span></a></div></div><ProfileArt /></section><section className="ticker"><div>DESIGN <b>✳</b> CÓDIGO <b>✳</b> CURIOSIDADE <b>✳</b> APRENDIZADO <b>✳</b> DESIGN <b>✳</b> CÓDIGO <b>✳</b></div></section><section className="about-section" id="sobre"><div><SectionLabel number="02">sobre mim</SectionLabel></div><div className="about-content"><h2>Entre o detalhe da interface e a lógica por trás dela.</h2><p>Estou estudando desenvolvimento web e descobrindo como transformar problemas reais em produtos simples, acessíveis e legais de usar. Gosto de aprender fazendo — e de compartilhar o caminho.</p><Link className="arrow-link" to="/contato">vamos conversar <span>↗</span></Link></div></section><section className="skills-section"><SectionLabel number="03">o que estou construindo</SectionLabel><div className="skills-grid">{skills.map(skill => <SkillCard key={skill.name} {...skill} />)}</div></section><section className="feature-project"><div><SectionLabel number="04">um projeto recente</SectionLabel><div className="feature-meta"><span>01 / 03</span><span>web · 2024</span></div></div><div className="feature-content"><h2>Solativa<br /><em>2024</em></h2><p>Um dos projetos que fazem parte da minha trajetória prática de aprendizado em desenvolvimento web.</p><a className="arrow-link" href={projects[0].href} target="_blank" rel="noreferrer">abrir no GitHub <span>↗</span></a></div><div className="project-stamp">K<br /><small>estudo<br />contínuo</small></div></section></main><Footer /></>
}

function SkillCard({ name, type, level, icon, href }) { const card = <><div className="skill-icon">{icon}</div><div><h3>{name}</h3><p>{type} <span>·</span> {level}</p></div><span className="skill-arrow">↗</span></>; return href ? <a className="skill-card" href={href} target="_blank" rel="noreferrer">{card}</a> : <article className="skill-card">{card}</article> }

function Projects() {
  const [filter, setFilter] = useState('todos')
  const [expanded, setExpanded] = useState(null)
  const visible = filter === 'todos' ? projects : projects.filter(p => p.category === filter)
  return <><main className="page projects-page"><div className="page-intro"><SectionLabel number="01">projetos selecionados</SectionLabel><h1>Coisas que<br /><em>fiz acontecer.</em></h1><p>Projetos reais no GitHub que mostram como penso, pratico e aprendo.</p></div><div className="filter-row"><span>filtrar por</span>{['todos', 'web'].map(item => <button key={item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="projects-list">{visible.map((project, index) => <article className={`project-card ${project.accent}`} key={project.title}><div className="project-index">0{index + 1}</div><div className="project-main"><div className="project-top"><span>{project.category} · {project.year}</span><button onClick={() => setExpanded(expanded === project.title ? null : project.title)} aria-label="Mostrar detalhes">{expanded === project.title ? '−' : '+'}</button></div><h2>{project.title}</h2>{expanded === project.title && <p className="project-detail">{project.description}</p>}<div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.href} target="_blank" rel="noreferrer">ver no GitHub <span>↗</span></a></div><div className="project-visual"><span>&lt; / &gt;</span></div></article>)}</div></main><Footer /></>
}

function Contact() { return <><main className="page contact-page"><SectionLabel number="01">contato</SectionLabel><div className="contact-grid"><div><h1>Vamos fazer<br /><em>algo legal.</em></h1><p>Tem uma ideia, projeto ou só quer trocar uma ideia sobre tecnologia e design? Minha caixa de entrada está aberta.</p><a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL} <span>↗</span></a></div><div className="contact-card"><span className="card-kicker">encontre-me por aí</span><a href="https://www.linkedin.com/in/karol-guimaraes/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://github.com/guimaraeskarol" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><div className="contact-symbol">✳</div></div></div></main><Footer /></> }

function App() { return <><Header /><Routes><Route path="/" element={<Home />} /><Route path="/projetos" element={<Projects />} /><Route path="/contato" element={<Contact />} /></Routes></> }

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
