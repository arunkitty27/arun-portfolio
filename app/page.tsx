import Navbar from './components/Navbar'
import { BentoSkillCard } from './components/ui/BentoSkillCard'
import { TechDeck } from './components/ui/TechDeck'
import { TechDeckSection } from './components/ui/TechDeckSection'
import ScrollProgress from './components/ScrollProgress'
import Typewriter from './components/Typewriter'
import RevealObserver from './components/RevealObserver'
import ContactForm from './components/ContactForm'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <RevealObserver />

      <main>
        {/* ── HERO ── */}
        <section id="hero">
          <div className="container">
            <div className="hero-layout">
              {/* Left */}
              <div>
                <div className="hero-badge reveal">
                  <div className="badge-dot"></div>
                  Agentic AI Developer
                </div>

                <h1 className="hero-heading" data-reveal>
                  <span className="line">
                    <span className="line-inner">Building</span>
                  </span>
                  <span className="line">
                    <span className="line-inner">
                      autonomous <em className="outline">systems</em>
                    </span>
                  </span>
                </h1>

                <p className="hero-sub" data-reveal>
                  I design and build AI agents that don&apos;t just respond — they{' '}
                  <strong>reason, plan, and execute</strong>. Specializing in
                  document intelligence, multi-agent orchestration, and RAG
                  pipelines that work in the real world.
                </p>

                <div className="hero-keywords reveal d1">
                  <span className="kw-chip">Agentic Workflows</span>
                  <span className="kw-chip">Multi-Agent Orchestration</span>
                  <span className="kw-chip">Document Intelligence</span>
                  <span className="kw-chip">RAG Pipelines</span>
                  <span className="kw-chip">LLM Integration</span>
                  <span className="kw-chip">Image-to-Structure</span>
                  <span className="kw-chip">Embeddings & Vector DB</span>
                  <span className="kw-chip">Quantization</span>
                  <span className="kw-chip">Tokenization</span>
                  <span className="kw-chip">Azure AI</span>
                  <span className="kw-chip">Microsoft Admin</span>
                  <span className="kw-chip">Next.js & Node.js</span>
                </div>

                <Typewriter />

                <div className="hero-actions reveal">
                  <Link href="#projects" className="btn-primary">
                    View LAWWORLD
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link href="#contact" className="btn-secondary">
                    Get in touch
                  </Link>
                </div>
              </div>

              {/* Right — Full width photo */}
              <div className="hero-visual reveal-scale d3">
                <div className="hero-photo-full">
                  <img
                    src="/arun-photo.png"
                    alt="Arun — Agentic AI Developer"
                    className="hero-img"
                  />
                </div>
              </div>
            </div>
          </div>


        </section>

        {/* ── TECH DECK ── */}
        <section id="tech-deck" className="section-pad">
          <TechDeckSection />
        </section>

        {/* ── MARQUEE ── */}
        <section id="marquee-strip">
          <div className="marquee-track">
            {[
              ['Agentic AI', 'Developer'],
              ['Multi-Agent', 'Workflows'],
              ['Document', 'Intelligence'],
              ['RAG', 'Pipelines'],
              ['Embeddings', '& Vector DB'],
              ['LLM', 'Orchestration'],
              ['Quantization', '& Tokenization'],
              ['Azure AI', 'Services'],
              ['Microsoft', 'Admin'],
              ['Next.js', 'Frontends'],
              ['Node.js', 'Backends'],
              ['Agentic AI', 'Developer'],
              ['Multi-Agent', 'Workflows'],
              ['Document', 'Intelligence'],
              ['RAG', 'Pipelines'],
              ['Embeddings', '& Vector DB'],
              ['LLM', 'Orchestration'],
              ['Quantization', '& Tokenization'],
              ['Azure AI', 'Services'],
              ['Microsoft', 'Admin'],
              ['Next.js', 'Frontends'],
              ['Node.js', 'Backends'],
            ].map(([val, lbl], i) => (
              <div className="marquee-item" key={i}>
                <span className="marquee-val">{val}</span>
                <span className="marquee-lbl">{lbl}</span>
                <div className="marquee-sep"></div>
              </div>
            ))}
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="section-pad">
          <div className="container">
            <div className="about-layout">
              <div className="about-left reveal-left">
                <span className="label">01 — About</span>
                <h2 className="about-heading">
                  Agents that turn messy documents into structured intelligence.
                </h2>
                <p className="about-body">
                  With <strong>2 years</strong> focused on agentic AI, I build
                  systems that take in unstructured data — scanned contracts,
                  legal documents, images — and extract, reason, and synthesize
                  structured outputs through multi-agent workflows.
                </p>
                <p className="about-body">
                  Currently working on <strong>LAWWORLD</strong>, building AI
                  agents that handle the full legal research pipeline: document
                  parsing, clause extraction, RAG-based reasoning, and end-to-end
                  solution delivery — all orchestrated by agents that know their
                  role.
                </p>
              </div>

              <div className="about-right reveal-right">
                {[
                  {
                    num: '01',
                    title: 'Image Processing & Embeddings',
                    desc: 'Scanned documents → structured data. Agents that understand layout, extract tables, and generate vector embeddings for semantic search.',
                  },
                  {
                    num: '02',
                    title: 'Multi-Agent Workflows',
                    desc: 'Each agent has a role, a toolset, and a goal. Orchestrated with LangChain, connected through MongoDB, deployed with Next.js and Node.js.',
                  },
                  {
                    num: '03',
                    title: 'Quantization & Tokenization',
                    desc: 'Optimizing LLM inference with quantization techniques. Building efficient tokenization pipelines for domain-specific legal vocabulary.',
                  },
                  {
                    num: '04',
                    title: 'Azure & Microsoft Admin',
                    desc: 'Deploying and managing AI workloads on Azure. Microsoft 365 admin, Entra ID, and enterprise AI environment setup and governance.',
                  },
                  {
                    num: '05',
                    title: 'RAG & Vector Infrastructure',
                    desc: 'Vector DB design, embedding pipelines, and hybrid retrieval. Making sure agents get the right context at the right time.',
                  },
                  {
                    num: '06',
                    title: 'End-to-End Production Systems',
                    desc: 'Not demos. LAWWORLD is live — handling real legal research with agents that run reliably day in, day out.',
                  },
                ].map((pill) => (
                  <div className="about-pill" key={pill.num}>
                    <span className="pill-num">{pill.num}</span>
                    <div className="pill-content">
                      <h4>{pill.title}</h4>
                      <p>{pill.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="section-pad">
          <div className="container">
            <div className="section-header">
              <span className="label">02 — Work</span>
              <h2 className="section-title">LAWWORLD.</h2>
              <p className="section-sub">
                An AI legal platform — one place for all your legal research and
                end-to-end solutions. Agents that parse, reason, verify, and deliver.
              </p>
            </div>

            <div className="project-card reveal">
              <div className="project-top">
                <div>
                  <div className="project-meta">
                    <span className="project-index">01</span>
                    <span className="project-year">Active</span>
                  </div>
                  <h3 className="project-name">LAWWORLD — AI Legal Platform</h3>
                  <p className="project-desc">
                    A full-stack legal AI platform where autonomous agents handle
                    the entire research workflow. From uploading scanned contracts
                    to delivering structured, cited legal analysis — no manual
                    intervention at any stage.
                  </p>
                  <p className="project-desc">
                    Built with <strong>multi-agent orchestration</strong>: a Parser
                    agent handles OCR and layout understanding for scanned
                    documents; an Extractor agent pulls clauses and maps them to
                    schemas; a Reasoner agent uses RAG to cross-reference with case
                    law; a Verifier agent validates extracted data against legal
                    standards; and a Reporter agent synthesizes everything into a
                    final deliverable.
                  </p>
                  <div className="project-tags">
                    <span className="project-tag">LangChain</span>
                    <span className="project-tag">RAG</span>
                    <span className="project-tag">Next.js</span>
                    <span className="project-tag">Node.js</span>
                    <span className="project-tag">MongoDB</span>
                    <span className="project-tag">Vector DB</span>
                    <span className="project-tag">Embeddings</span>
                    <span className="project-tag">OCR / Document AI</span>
                    <span className="project-tag">Azure</span>
                    <span className="project-tag">Quantization</span>
                    <span className="project-tag">Tokenization</span>
                  </div>
                </div>

                {/* Pipeline visual */}
                <div className="project-visual">
                  <div className="lawworld-visual">
                    <div className="lawworld-header">
                      <div className="lw-dot r"></div>
                      <div className="lw-dot y"></div>
                      <div className="lw-dot g"></div>
                      <span className="lw-title">lawworld — agent pipeline</span>
                    </div>
                    <div className="lw-body">
                      <div className="lw-step">
                        <div className="lw-step-icon parse">P</div>
                        <div className="lw-step-text">
                          <span>parse_doc</span> — Processing scanned PDF (47 pages)
                        </div>
                        <div className="lw-step-time">done</div>
                      </div>
                      <div className="lw-step">
                        <div className="lw-step-icon parse">O</div>
                        <div className="lw-step-text">
                          <span>ocr_run</span> — OCR complete, 3,240 text blocks extracted
                        </div>
                        <div className="lw-step-time">done</div>
                      </div>
                      <div className="lw-divider"></div>
                      <div className="lw-step">
                        <div className="lw-step-icon rag">R</div>
                        <div className="lw-step-text">
                          <span>retrieve_context</span> — RAG search: 12 relevant cases found
                        </div>
                        <div className="lw-step-time">done</div>
                      </div>
                      <div className="lw-step">
                        <div className="lw-step-icon agent">X</div>
                        <div className="lw-step-text">
                          <span>extract_clauses</span> — 23 clauses identified &amp; structured
                        </div>
                        <div className="lw-step-time">done</div>
                      </div>
                      <div className="lw-divider"></div>
                      <div className="lw-step">
                        <div className="lw-step-icon agent">V</div>
                        <div className="lw-step-text">
                          <span>verify_legality</span> — Risk analysis: 4 flagged clauses
                        </div>
                        <div className="lw-step-time">done</div>
                      </div>
                      <div className="lw-step">
                        <div className="lw-step-icon out">S</div>
                        <div className="lw-step-text">
                          <span>generate_report</span> — Structured legal brief ready
                        </div>
                        <div className="lw-step-time">running...</div>
                      </div>
                    </div>
                    <div className="lw-status-bar">
                      <div className="lw-status-item running">
                        <div className="status-dot"></div>
                        <span className="lw-status-val">5 agents active</span>
                      </div>
                      <div className="lw-status-item active">
                        <span>RAG</span>
                        <span className="lw-status-val">connected</span>
                      </div>
                      <div className="lw-status-item">
                        <span>Docs</span>
                        <span className="lw-status-val">47 / 47</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-bottom">
                <div className="project-links">
                  <a
                    href="https://github.com/Arun-Kitty"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    <span>github.com/Arun-Kitty</span>
                    <span className="link-arrow">↗</span>
                  </a>
                </div>
                <div className="project-status">
                  <div className="status-dot"></div>
                  Production — Active
                </div>
              </div>
            </div>

            {/* Autonomous Video Pipeline Card */}
            <div className="project-card reveal" style={{ marginTop: '20px' }}>
              <div className="project-top">
                <div>
                  <div className="project-meta">
                    <span className="project-index">02</span>
                    <span className="project-year">In Progress</span>
                  </div>
                  <h3 className="project-name">Autonomous Video Generation Pipeline</h3>
                  <p className="project-desc">
                    An end-to-end multi-agent system that transforms plain text input into fully animated, production-ready learning videos — complete with AI-generated avatars, Indian regional language voiceover, and interactive presentation overlays.
                  </p>
                  <p className="project-desc" style={{ marginTop: '-8px', marginBottom: '16px' }}>
                    <strong>Extremely rare in the market.</strong> Existing solutions charge ₹50K–₹3L per minute for comparable output. This pipeline automates the entire chain — analysis, script generation, visual planning, avatar animation, audio synthesis, and rendering — through specialized agents that work in parallel and sequence.
                  </p>
                  <div className="project-tags">
                    <span className="project-tag">Multi-Agent Pipeline</span>
                    <span className="project-tag">Video Generation</span>
                    <span className="project-tag">AI Avatar</span>
                    <span className="project-tag">TTS / Voice Synthesis</span>
                    <span className="project-tag">Indian Languages</span>
                    <span className="project-tag">Animation Engine</span>
                    <span className="project-tag">LangChain</span>
                    <span className="project-tag">Next.js</span>
                  </div>
                </div>

                {/* Pipeline flowchart */}
                <div className="project-visual" style={{ minHeight: '300px' }}>
                  <div className="video-pipeline">
                    <div className="vp-header">
                      <div className="lw-dot r"></div>
                      <div className="lw-dot y"></div>
                      <div className="lw-dot g"></div>
                      <span className="lw-title">video-gen — agent pipeline</span>
                    </div>
                    <div className="vp-body">

                      {/* Input */}
                      <div className="vp-row">
                        <div className="vp-node vp-input">
                          <div className="vp-node-icon">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                          </div>
                          <span>Text Input</span>
                        </div>
                      </div>

                      <div className="vp-arrow">↓</div>

                      {/* Phase 1 */}
                      <div className="vp-row vp-row-split">
                        <div className="vp-node vp-agent">
                          <div className="vp-node-icon vp-icon-cyan">A</div>
                          <span>Analyzer</span>
                        </div>
                        <div className="vp-node vp-agent">
                          <div className="vp-node-icon vp-icon-red">S</div>
                          <span>Script Gen</span>
                        </div>
                        <div className="vp-node vp-agent">
                          <div className="vp-node-icon vp-icon-violet">V</div>
                          <span>Visual Plan</span>
                        </div>
                      </div>

                      <div className="vp-arrow">↓</div>

                      {/* Phase 2 */}
                      <div className="vp-row vp-row-split">
                        <div className="vp-node vp-agent">
                          <div className="vp-node-icon vp-icon-amber">Av</div>
                          <span>Avatar Agent</span>
                        </div>
                        <div className="vp-node vp-agent">
                          <div className="vp-node-icon vp-icon-lime">An</div>
                          <span>Animation</span>
                        </div>
                        <div className="vp-node vp-agent">
                          <div className="vp-node-icon vp-icon-pink">Au</div>
                          <span>Audio Synth</span>
                        </div>
                      </div>

                      <div className="vp-arrow">↓</div>

                      {/* Output */}
                      <div className="vp-row">
                        <div className="vp-node vp-output">
                          <div className="vp-node-icon vp-icon-out">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                          </div>
                          <span>Final Video</span>
                        </div>
                      </div>

                    </div>
                    <div className="vp-footer">
                      <span className="vp-note">⚡ 7 agents · Parallel + Sequential · 4 languages</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="project-bottom">
                <div className="project-links">
                  <span className="project-link" style={{ cursor: 'default', color: 'var(--text-muted)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    <span>Market rate: ₹50K–₹3L/min</span>
                  </span>
                </div>
                <div className="project-status">
                  <div className="status-dot"></div>
                  Under Development
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PHILOSOPHY ── */}
        <section id="philosophy" className="section-pad">
          <div className="container">
            <div className="philosophy-inner">
              <div className="philosophy-label reveal">03 — How I think</div>
              <h2 className="philosophy-text reveal">
                An agent isn&apos;t a prompt.
                <br />
                It&apos;s a <span className="highlight">role, a toolset,</span>
                <br />
                and a goal — wired into a system
                <br />
                that <em>actually works</em>.
              </h2>

              <div className="philosophy-pillars">
                {[
                  {
                    num: '// 01',
                    name: 'Agents have specialties',
                    desc: 'Every agent I build has a clear role. A parser doesn\'t reason. A reasoner doesn\'t output HTML. Specialization is what makes multi-agent systems reliable, not just interesting.',
                  },
                  {
                    num: '// 02',
                    name: 'Documents are messy',
                    desc: 'Scanned copies, rotated pages, handwritten margins — production documents are chaos. Image processing agents handle this with OCR, layout analysis, and adaptive extraction.',
                  },
                  {
                    num: '// 03',
                    name: 'Ship the system',
                    desc: 'LAWWORLD runs in production. Not a demo. Not a prototype. The gap between an impressive agent demo and a system that ships on time is where most projects fail — I live in that gap.',
                  },
                ].map((p, i) => (
                  <div className={`pillar reveal d${i + 1}`} key={p.num}>
                    <div className="pillar-num">{p.num}</div>
                    <div className="pillar-name">{p.name}</div>
                    <div className="pillar-desc">{p.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CAPABILITIES ── */}
        <section id="capabilities" className="section-pad">
          <div className="container">
            <div className="section-header">
              <span className="label">04 — Toolkit</span>
              <h2 className="section-title">What I work with.</h2>
            </div>

            <div className="caps-grid">
              {[
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  ),
                  name: 'Multi-Agent Orchestration',
                  desc: 'LangChain, custom agent loops. Agents with roles, tools, and memory connected in dependency-aware pipelines.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <ellipse cx="12" cy="5" rx="9" ry="3" />
                      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                    </svg>
                  ),
                  name: 'RAG Pipelines',
                  desc: 'Retrieval-augmented generation over legal corpora. Hybrid search, chunking strategies, and re-ranking for accurate context.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  ),
                  name: 'Document Intelligence',
                  desc: 'OCR, layout analysis, table extraction. Turning scanned PDFs and images into structured, queryable data.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M22 12h-2M4 12H2M19.07 19.07l-1.41-1.41M5.34 5.34L3.93 3.93" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                  ),
                  name: 'LLM Integration',
                  desc: 'All major LLM providers connected and evaluated. Choosing the right model for the right task — cost, latency, and accuracy.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  ),
                  name: 'Next.js & Node.js',
                  desc: 'Modern React/Next.js interfaces paired with Node.js backends. Streaming responses, real-time agent status, and scalable API layers.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  ),
                  name: 'Agent Evaluation',
                  desc: 'RAGAs, LLM-as-judge, structured output validation. Making sure agents are right more often than they\'re wrong.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                      <line x1="12" y1="22.08" x2="12" y2="12" />
                    </svg>
                  ),
                  name: 'Embeddings & Vector DB',
                  desc: 'Embedding generation, vector database design, and similarity search. Semantic retrieval that makes agent context accurate and fast.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                    </svg>
                  ),
                  name: 'Quantization & Tokenization',
                  desc: 'LLM inference optimization with quantization. Custom tokenizers for domain-specific vocabulary, reducing cost and latency without losing accuracy.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M18 10h-4V6" />
                      <path d="M14 10l7.07-7.07" />
                      <path d="M11.93 14.93l-3.93 3.93" />
                      <path d="M6 14h4" />
                      <path d="M6 18h4" />
                      <path d="M6 10h4" />
                      <path d="M10 6l3.93 3.93" />
                      <circle cx="18" cy="18" r="3" />
                    </svg>
                  ),
                  name: 'Azure AI Services',
                  desc: 'Deploying and scaling AI workloads on Azure. Azure OpenAI, Azure AI Search, and managed ML services for production-grade AI infrastructure.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                  ),
                  name: 'Microsoft Admin',
                  desc: 'Microsoft 365 admin, Entra ID, Azure AD, and enterprise environment governance. Managing identities, access, and compliance at scale.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" />
                      <path d="M2 17l10 5 10-5" />
                      <path d="M2 12l10 5 10-5" />
                    </svg>
                  ),
                  name: 'Cloud Infrastructure',
                  desc: 'Building resilient cloud infrastructure for AI systems. Load balancing, auto-scaling, monitoring, and incident response for production AI.',
                },
                {
                  icon: (
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  ),
                  name: 'AI Ethics & Governance',
                  desc: 'Responsible AI deployment with evaluation frameworks, bias detection, and governance policies for enterprise AI systems.',
                },
              ].map((cap, i) => (
                <div className={`cap-cell reveal d${(i % 3) + 1}`} key={cap.name}>
                  <div className="cap-icon">{cap.icon}</div>
                  <div className="cap-name">{cap.name}</div>
                  <div className="cap-desc">{cap.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILL RATES (BENTO) ── */}
        <section className="skills-bento-section">
          <div className="container">
            <div className="section-header">
              <span className="label">04b — Depth</span>
              <h2 className="section-title">Skill self-assessment.</h2>
            </div>

            <div className="skills-bento-grid">
              <BentoSkillCard
                title="Agentic AI"
                value="80%"
                subtitle="Multi-agent pipelines, LangChain, autonomous task execution"
                colors={['#10B981', '#34D399', '#6EE7B7']}
                fillPercent={80}
                wide
              />
              <BentoSkillCard
                title="Database"
                value="80%"
                subtitle="MongoDB, vector stores, data modeling"
                colors={['#3B82F6', '#60A5FA', '#93C5FD']}
                fillPercent={80}
              />
              <BentoSkillCard
                title="Frontend"
                value="70%"
                subtitle="Next.js, React, responsive UI"
                colors={['#F59E0B', '#FCD34D', '#FDE68A']}
                fillPercent={70}
              />
              <BentoSkillCard
                title="Azure"
                value="70%"
                subtitle="Azure AI, cloud infrastructure"
                colors={['#8B5CF6', '#A78BFA', '#C4B5FD']}
                fillPercent={70}
              />
              <BentoSkillCard
                title="Research capability"
                value="100%"
                subtitle="Anything can be done by doing research. If I don't know something yet, I will learn it. No blocker is permanent."
                colors={['#EC4899', '#F472B6', '#FB7185']}
                fillPercent={100}
                full
                highlight
              />
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="section-pad">
          <div className="container">
            <div className="contact-layout">
              <div className="reveal-left">
                <span className="label">05 — Contact</span>
                <h2 className="contact-heading">Let&apos;s build something.</h2>
                <p className="contact-sub">
                  Working on agentic AI, multi-agent pipelines, or legal/document
                  intelligence? I&apos;d love to hear about it.
                </p>

                <div className="contact-links">
                  <a
                    href="mailto:arunkumart271001@gmail.com"
                    className="contact-link"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span>arunkumart271001@gmail.com</span>
                    <span className="link-arrow">↗</span>
                  </a>
                  <a
                    href="https://github.com/Arun-Kitty"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    <span>github.com/Arun-Kitty</span>
                    <span className="link-arrow">↗</span>
                  </a>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer>
        <div className="container">
          <div className="footer-inner">
            <div className="footer-name">Arun</div>
            <div className="footer-copy">
              © 2025 — Agentic AI Developer · LAWWORLD
            </div>
            <div className="footer-links">
              <a href="https://github.com/Arun-Kitty" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
