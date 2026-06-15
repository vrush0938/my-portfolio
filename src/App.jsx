import { useState, useEffect } from 'react'

const TABS = ['About', 'Resume', 'Projects', 'Contact']

const skills = [
  "C# / .NET Core", "Java", "Spring Boot", "Angular", "TypeScript",
  "REST APIs", "AWS", "Docker", "Kubernetes", "Azure DevOps",
  "CI/CD", "MSSQL", "Python", "PyTorch", "BERT", "OWASP"
]

const jobs = [
  {
    role: "Backend / Full Stack Engineer",
    company: "Intelliswift → Tenerity / cxLoyalty",
    period: "2022 – 2024",
    bullets: [
      "Processed Visa/Mastercard transactions at 99.99% uptime on AWS",
      "Built REST APIs in C#/.NET Core and Java Spring Boot",
      "Owned Azure DevOps CI/CD pipelines, cutting deployment time 25%",
      "Applied OWASP security across DataPal, Sentinel Gold, MyCreditTracker",
    ]
  },
  {
    role: "Independent Developer",
    company: "Freelance",
    period: "2024 – Present",
    bullets: [
      "Built Payment API service with .NET Core and Docker",
      "Developed multimodal AI sentiment analyser (BERT + ResNet-18)",
    ]
  }
]

const projects = [
  {
    title: "Payment API",
    desc: "Built a distributed payment processing API in Go with PostgreSQL, Kafka event streaming, and Docker orchestration across 3 microservices. Implemented API Gateway pattern, async event-driven notifications, and UUID-based idempotent payment handling.",
    stack: ["Go", "PostgreSQL", "Kafka", "Docker", "Microservices"],
    link: "https://github.com/vrush0938/Payment-api"
  },
  {
    title: "Multimodal Sentiment Analysis",
    desc: "MSc research combining BERT (text) + ResNet-18 (image) for sentiment classification using PyTorch and SMOTE.",
    stack: ["Python", "PyTorch", "BERT", "ResNet-18"],
    link: "https://github.com/vrush0938/Multimodal-Sentiment-Analysis"
  }
]

function Counter({ target }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const step = Math.ceil(target / 40)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 40)
    return () => clearInterval(timer)
  }, [target])
  return <span>{count}</span>
}

function Typewriter({ texts }) {
  const [displayed, setDisplayed] = useState("")
  const [ti, setTi] = useState(0)
  const [ci, setCi] = useState(0)
  useEffect(() => {
    const cur = texts[ti]
    if (ci < cur.length) {
      const t = setTimeout(() => { setDisplayed(cur.slice(0, ci + 1)); setCi(c => c + 1) }, 65)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => { setCi(0); setDisplayed(""); setTi(i => (i + 1) % texts.length) }, 2200)
      return () => clearTimeout(t)
    }
  }, [ci, ti, texts])
  return (
    <span style={{ color: "#3B82F6", fontFamily: "monospace" }}>
      {displayed}<span style={{ animation: "blink 1s step-end infinite" }}>_</span>
    </span>
  )
}

export default function App() {
  const [tab, setTab] = useState('About')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const sidebarW = 300

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', sans-serif; background: #0A0F1E; color: #F9FAFB; min-height: 100vh; }
        @keyframes blink { 50% { opacity: 0; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.5s ease forwards; }
        .tab-btn { background: none; border: none; color: #9CA3AF; cursor: pointer; padding: 0.6rem 1.2rem; border-radius: 6px; font-size: 0.9rem; font-weight: 500; transition: all 0.2s; }
        .tab-btn:hover { color: #F9FAFB; background: #1F2937; }
        .tab-btn.active { color: #3B82F6; background: #1E3A5F; }
        .skill-tag { background: #111827; border: 1px solid #1F2937; color: #3B82F6; font-family: monospace; font-size: 0.8rem; padding: 0.35rem 0.8rem; border-radius: 4px; }
        .stack-tag { background: #0A0F1E; color: #10B981; font-family: monospace; font-size: 0.75rem; padding: 0.25rem 0.6rem; border-radius: 4px; border: 1px solid #064E3B; }
        .card { background: #111827; border: 1px solid #1F2937; border-radius: 10px; padding: 1.5rem; }
        .project-card { background: #111827; border: 1px solid #1F2937; border-radius: 10px; padding: 1.5rem; transition: border-color 0.2s, transform 0.2s; }
        .project-card:hover { border-color: #3B82F6; transform: translateY(-3px); }
        .cta-btn { background: #3B82F6; color: #fff; padding: 0.7rem 1.4rem; border-radius: 6px; font-weight: 600; font-size: 0.9rem; text-decoration: none; display: inline-block; transition: background 0.2s; }
        .cta-btn:hover { background: #2563EB; }
        .outline-btn { border: 1px solid #3B82F6; color: #3B82F6; padding: 0.7rem 1.4rem; border-radius: 6px; font-weight: 600; font-size: 0.9rem; text-decoration: none; display: inline-block; transition: all 0.2s; }
        .outline-btn:hover { background: #1E3A5F; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0A0F1E; } ::-webkit-scrollbar-thumb { background: #1F2937; border-radius: 3px; }
        @media (max-width: 768px) {
          .layout { flex-direction: column !important; }
          .sidebar { width: 100% !important; position: relative !important; height: auto !important; }
        }
      `}</style>

      <div className="layout" style={{ display: "flex", minHeight: "100vh" }}>

        {/* SIDEBAR */}
        <aside className="sidebar" style={{
          width: sidebarW, minWidth: sidebarW, background: "#0D1424",
          borderRight: "1px solid #1F2937", padding: "2rem 1.5rem",
          position: "sticky", top: 0, height: "100vh", overflowY: "auto",
          display: "flex", flexDirection: "column", gap: "1.5rem"
        }}>
          {/* Profile */}
          <div style={{ textAlign: "center" }}>
            <div style={{
              width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg, #3B82F6, #10B981)",
              margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "2rem", fontWeight: 700, color: "#fff"
            }}>VJ</div>
            <h1 style={{ fontSize: "1.2rem", fontWeight: 700 }}>Vrashabh Joshi</h1>
            <div style={{
              background: "#1E3A5F", color: "#3B82F6", fontSize: "0.8rem",
              padding: "0.3rem 0.8rem", borderRadius: "20px", display: "inline-block", marginTop: "0.5rem"
            }}>
              .NET Full Stack Engineer
            </div>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #1F2937" }} />

          {/* Contact Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { label: "Email", value: "vrashabh.joshi24@gmail.com", href: "mailto:vrashabh.joshi24@gmail.com" },
              { label: "Location", value: "Dublin, Ireland" },
              { label: "Visa", value: "Stamp 1G — No sponsorship needed", green: true },
            ].map(item => (
              <div key={item.label}>
                <p style={{ color: "#6B7280", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>{item.label}</p>
                {item.href
                  ? <a href={item.href} style={{ color: "#9CA3AF", fontSize: "0.82rem", wordBreak: "break-all" }}>{item.value}</a>
                  : <p style={{ color: item.green ? "#10B981" : "#9CA3AF", fontSize: "0.82rem", fontWeight: item.green ? 600 : 400 }}>{item.value}</p>
                }
              </div>
            ))}
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #1F2937" }} />

          {/* Stats */}
          <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
            {[{ n: 2, label: "Yrs Exp" }, { n: 5, label: "Projects" }, { n: 3, label: "Certs" }].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#3B82F6" }}>
                  +<Counter target={s.n} />
                </div>
                <div style={{ fontSize: "0.7rem", color: "#6B7280", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #1F2937" }} />

          {/* Social Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <a href="https://linkedin.com/in/vrashabh-joshi" target="_blank" rel="noreferrer"
              style={{ color: "#9CA3AF", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "#3B82F6" }}>↗</span> LinkedIn
            </a>
            <a href="https://github.com/vrush0938" target="_blank" rel="noreferrer"
              style={{ color: "#9CA3AF", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "#3B82F6" }}>↗</span> GitHub
            </a>
            <a href="/Vrashabh_Joshi_FSE_CV.pdf" download
              style={{ color: "#9CA3AF", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ color: "#10B981" }}>↓</span> Download CV
            </a>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main style={{ flex: 1, padding: "2.5rem 2rem", maxWidth: "800px" }}>

          {/* Hero */}
          <div className="fade-up" style={{ marginBottom: "3rem" }}>
            <p style={{ color: "#6B7280", fontFamily: "monospace", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
              &gt; Hello, World!
            </p>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: "1rem" }}>
              I build <Typewriter texts={[".NET backends", "fintech APIs", "cloud systems", "secure software"]} />
            </h2>
            <p style={{ color: "#9CA3AF", lineHeight: 1.8, maxWidth: "540px", marginBottom: "1.5rem" }}>
              Dublin-based engineer specialising in payment infrastructure, REST APIs, and cloud-native systems.
              2+ years processing Visa/Mastercard transactions at scale.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a href="#contact" className="cta-btn" onClick={() => setTab('Contact')}>Get In Touch</a>
              <a href="#projects" className="outline-btn" onClick={() => setTab('Projects')}>View Projects</a>
            </div>
          </div>

          {/* Tabs */}
          <div style={{
            display: "flex", gap: "0.5rem", borderBottom: "1px solid #1F2937",
            marginBottom: "2rem", flexWrap: "wrap"
          }}>
            {TABS.map(t => (
              <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>

          {/* TAB: ABOUT */}
          {tab === 'About' && (
            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div className="card">
                <h3 style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>Who I Am</h3>
                <p style={{ color: "#9CA3AF", lineHeight: 1.9 }}>
                  I'm a backend and full stack engineer with a strong foundation in financial systems —
                  specifically Visa and Mastercard transaction processing at 99.99% uptime.
                  I hold an MSc in Secure Software Engineering from Dublin City University (2025),
                  where my research explored multimodal AI combining BERT and ResNet-18.
                  I bring both production engineering discipline and research-level ML curiosity to every role.
                </p>
              </div>
              <div>
                <h3 style={{ marginBottom: "1rem", fontSize: "1.1rem" }}>Tech Stack</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                  {skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            </div>
          )}

          {/* TAB: RESUME */}
          {tab === 'Resume' && (
            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div>
                <h3 style={{ marginBottom: "1rem", fontSize: "1.1rem", color: "#3B82F6" }}>Experience</h3>
                {jobs.map((job, i) => (
                  <div key={i} className="card" style={{ marginBottom: "1rem", position: "relative", paddingLeft: "1.5rem", borderLeft: "3px solid #3B82F6" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                      <div>
                        <h4 style={{ fontWeight: 600 }}>{job.role}</h4>
                        <p style={{ color: "#3B82F6", fontSize: "0.85rem", marginTop: "0.2rem" }}>{job.company}</p>
                      </div>
                      <span style={{ color: "#6B7280", fontFamily: "monospace", fontSize: "0.8rem" }}>{job.period}</span>
                    </div>
                    <ul style={{ paddingLeft: "1rem" }}>
                      {job.bullets.map((b, j) => (
                        <li key={j} style={{ color: "#9CA3AF", fontSize: "0.88rem", lineHeight: 1.8 }}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ marginBottom: "1rem", fontSize: "1.1rem", color: "#3B82F6" }}>Education</h3>
                {[
                  { degree: "MSc Secure Software Engineering", school: "Dublin City University", period: "2024–2025", note: "Research: BERT + ResNet-18 multimodal sentiment analysis" },
                  { degree: "BE Information Technology", school: "University (India)", period: "2018–2022", note: "Software Engineering, Databases, Networking" },
                ].map((e, i) => (
                  <div key={i} className="card" style={{ marginBottom: "1rem", borderLeft: "3px solid #10B981" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div>
                        <h4 style={{ fontWeight: 600 }}>{e.degree}</h4>
                        <p style={{ color: "#10B981", fontSize: "0.85rem", marginTop: "0.2rem" }}>{e.school}</p>
                        <p style={{ color: "#6B7280", fontSize: "0.8rem", marginTop: "0.25rem" }}>{e.note}</p>
                      </div>
                      <span style={{ color: "#6B7280", fontFamily: "monospace", fontSize: "0.8rem" }}>{e.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PROJECTS */}
          {tab === 'Projects' && (
            <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
              {projects.map((p, i) => (
                <div key={i} className="project-card">
                  <h3 style={{ fontWeight: 600, marginBottom: "0.75rem" }}>{p.title}</h3>
                  <p style={{ color: "#9CA3AF", fontSize: "0.88rem", lineHeight: 1.7, marginBottom: "1rem" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.25rem" }}>
                    {p.stack.map(s => <span key={s} className="stack-tag">{s}</span>)}
                  </div>
                  <a href={p.link} target="_blank" rel="noreferrer" style={{ color: "#3B82F6", fontSize: "0.85rem", fontWeight: 600 }}>
                    View on GitHub →
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* TAB: CONTACT */}
          {tab === 'Contact' && (
            <div className="fade-up" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div className="card">
                <h3 style={{ marginBottom: "0.75rem" }}>Open to Opportunities</h3>
                <p style={{ color: "#9CA3AF", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                  Actively looking for backend and full stack engineering roles in Dublin.
                  Permanent or contract. <span style={{ color: "#10B981", fontWeight: 600 }}>No sponsorship required — Stamp 1G holder.</span>
                </p>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <a href="mailto:vrashabh.joshi24@gmail.com" className="cta-btn">Send Email</a>
                  <a href="https://linkedin.com/in/vrashabh-joshi" target="_blank" rel="noreferrer" className="outline-btn">LinkedIn</a>
                  <a href="https://github.com/vrush0938" target="_blank" rel="noreferrer" className="outline-btn">GitHub</a>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </>
  )
}