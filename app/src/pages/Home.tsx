import React, { useEffect, useRef, useState } from 'react'
import { 
  Mail, Phone, MapPin, ChevronDown, ExternalLink, 
  Play, BarChart3, Clapperboard, PenTool, Megaphone, 
  Globe, Video, Mic, ArrowRight
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

/* ─── Reusable: Section wrapper with scroll-reveal ─── */
function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true)
    }, { threshold: 0.12 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

/* ─── Navbar ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Journey', href: '#journey' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="text-lg font-bold text-white tracking-tight">
          Wesley<span className="text-amber">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-slate-300 hover:text-amber transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="hidden md:inline-flex">
          <Button size="sm" className="bg-amber text-navy-900 hover:bg-amber-light font-semibold">
            Get in Touch
          </Button>
        </a>
      </div>
    </nav>
  )
}

/* ─── Hero ─── */
function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setLoaded(true) }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-navy-900/80 to-navy-900" />
      </div>

      {/* Floating particles effect (CSS-only) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber/20 animate-pulse-glow"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${Math.random() * 3 + 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <Badge className="mb-6 bg-white/10 text-amber border-amber/30 hover:bg-white/15">
            AI & Digital Media | Hong Kong Baptist University
          </Badge>
        </div>

        <h1
          className={`text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-6 transition-all duration-1000 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Storytelling
          <br />
          <span className="text-gradient">Meets Data.</span>
        </h1>

        <p
          className={`text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-1000 delay-400 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          I'm <strong className="text-white">Wesley XIE</strong> — a content creator and brand
          operator bridging traditional media craft with AI-powered digital strategy.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <a href="#projects">
            <Button size="lg" className="bg-amber text-navy-900 hover:bg-amber-light font-semibold px-8">
              View My Work <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
          <a href="#about">
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8">
              Learn More
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-400 hover:text-amber transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  )
}

/* ─── About ─── */
function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Avatar / Visual */}
          <RevealSection>
            <div className="relative max-w-md mx-auto">
              {/* Main portrait */}
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-glow-lg border border-white/10">
                <img
                  src="/photo-host.jpg"
                  alt="Wesley XIE"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-4 border border-amber/20 rounded-3xl pointer-events-none" />
              
              {/* Location badge */}
              <div className="absolute -bottom-6 -right-6 glass rounded-xl px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Based in</div>
                  <div className="text-sm font-semibold text-white">Hong Kong</div>
                </div>
              </div>
              
              {/* Behind-the-scenes thumbnail */}
              <div className="absolute -bottom-4 -left-8 w-32 h-24 rounded-xl overflow-hidden border-2 border-navy-900 shadow-lg hidden md:block">
                <img
                  src="/photo-stage.jpg"
                  alt="Stage hosting"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </RevealSection>

          {/* Text */}
          <RevealSection delay={200}>
            <div>
              <h2 className="section-title">About Me</h2>
              <div className="w-16 h-1 bg-amber rounded-full mb-6" />
              <p className="text-slate-300 leading-relaxed mb-6">
                I'm a content creator and brand operator straddling the line between traditional
                storytelling and digital innovation. My undergraduate years in Broadcasting & Television
                gave me end-to-end production skills — from news gathering to program editing — and
                instilled a rigorous narrative instinct.
              </p>
              <p className="text-slate-300 leading-relaxed mb-6">
                Now, as an <strong className="text-white">AI & Digital Media Master's student</strong> at
                Hong Kong Baptist University, I'm systematically exploring big-data analytics, digital
                marketing, and media management. My mission is simple: fuse data-driven insights with
                human-centered storytelling to create content that resonates and performs.
              </p>
              <p className="text-slate-300 leading-relaxed mb-8">
                I've built brand content matrices from scratch at a tech company and produced
                award-winning news reports inside a TV studio. I thrive at the intersection of
                creativity and analytics — whether that means optimizing a social-media SOP or
                cutting a documentary that moves people to act.
              </p>

              <div className="flex flex-wrap gap-3">
                {['Content Creation', 'Brand Operations', 'Video Production', 'Data Analytics', 'Social Media', 'AI & Digital Media'].map((tag) => (
                  <Badge key={tag} variant="outline" className="border-white/15 text-slate-300 hover:border-amber/50 hover:text-amber transition-colors">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}

/* ─── Projects ─── */
function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Tech Brand Content Matrix — 0 to 30,000+ Posts',
      role: 'Brand Operations Intern',
      org: 'Shenzhen Tianchuangjin Technology',
      image: '/project-brand.jpg',
      icon: <Megaphone className="w-5 h-5" />,
      description:
        'Built and operated multi-platform brand accounts (Xiaohongshu, Douyin) from scratch. Tracked trending topics, produced content, established user-feedback loops, and iterated SOPs. Generated 30,000+ high-engagement posts that grew brand awareness from zero to measurable market presence.',
      tags: ['Brand Ops', 'Xiaohongshu', 'Douyin', 'Content Strategy', 'Data Tracking'],
    },
    {
      id: 2,
      title: 'Award-Winning News & Documentary Production',
      role: 'Reporter / Director-Editor Intern',
      org: 'Shenyang Radio & TV Station',
      image: '/photo-camera.jpg',
      icon: <Clapperboard className="w-5 h-5" />,
      description:
        'Independently produced 20+ news features and documentary videos across the full lifecycle: story pitching, on-site reporting, multi-camera coordination, post-production (editing, color, pacing), and voice-over narration. Multiple pieces won internal station awards; one community report surpassed 50,000 plays on local media platforms.',
      tags: ['News Reporting', 'Video Editing', 'Documentary', 'Voice-over', 'Awards'],
    },
  ]

  return (
    <section id="projects" className="py-24 md:py-32 bg-navy-950/50">
      <div className="max-w-6xl mx-auto px-6">
        <RevealSection className="mb-16">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Two defining experiences that shaped my ability to operate across the full spectrum —
            from viral social content to broadcast-quality journalism.
          </p>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <RevealSection key={p.id} delay={i * 200}>
              <div className="group h-full glass rounded-2xl overflow-hidden hover:border-amber/30 transition-all duration-500 hover:shadow-glow">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-navy-900/80 text-amber border-amber/30 backdrop-blur-sm">
                      {p.icon}
                      <span className="ml-1">{p.role}</span>
                    </Badge>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <div className="text-xs text-amber mb-2 font-medium uppercase tracking-wider">{p.org}</div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Journey (Timeline) ─── */
function Journey() {
  const milestones = [
    {
      period: '2025 — Present',
      title: 'MSc in AI & Digital Media',
      org: 'Hong Kong Baptist University',
      desc: 'Studying media management, global marketing strategy, big data & social media marketing, big data management & analytics, and digital media data mining.',
      icon: <Globe className="w-5 h-5" />,
      active: true,
    },
    {
      period: 'Jan 2025 — Mar 2025',
      title: 'Brand Operations Intern',
      org: 'Shenzhen Tianchuangjin Technology',
      desc: 'End-to-end operation of multi-platform brand accounts (Xiaohongshu, Douyin). Hot-topic tracking, content production, user feedback loops, SOP optimization. Produced 30,000+ high-engagement posts.',
      icon: <BarChart3 className="w-5 h-5" />,
      active: false,
    },
    {
      period: '2020 — 2024',
      title: 'BA in Broadcasting & Television',
      org: 'Liaoning University',
      desc: 'Core courses: TV broadcasting & hosting, radio & TV program production, all-media news writing, mass communication. Multiple academic scholarships.',
      icon: <Video className="w-5 h-5" />,
      active: false,
      photo: '/photo-academic.jpg',
    },
    {
      period: 'Jun 2024 — Dec 2024',
      title: 'Reporter / Director-Editor Intern',
      org: 'Shenyang Radio & TV Station',
      desc: 'Independently produced 20+ news & documentary videos. Full-cycle ownership: pitching, shooting, editing, color, voice-over. Award-winning pieces; one report exceeded 50,000 plays.',
      icon: <Mic className="w-5 h-5" />,
      active: false,
    },
  ]

  return (
    <section id="journey" className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <RevealSection className="text-center mb-16">
          <h2 className="section-title">My Journey</h2>
          <p className="section-subtitle mx-auto">
            From broadcast studio floors to AI classrooms — a path built on hands-on production
            and an appetite for what's next.
          </p>
        </RevealSection>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber/50 via-white/10 to-transparent" />

          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0
            return (
              <RevealSection key={i} delay={i * 150}>
                <div className={`relative flex items-start gap-6 md:gap-0 mb-12 last:mb-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-navy-900 border-2 border-amber z-10 mt-1.5 shadow-glow" />

                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                    <div className={`glass rounded-xl p-6 inline-block text-left max-w-md ${m.active ? 'border-amber/30 shadow-glow' : ''}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-amber">{m.icon}</span>
                        <span className="text-xs font-medium text-amber uppercase tracking-wider">{m.period}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">{m.title}</h3>
                      <div className="text-sm text-slate-300 font-medium mb-3">{m.org}</div>
                      {'photo' in m && m.photo && (
                        <div className="mb-3 rounded-lg overflow-hidden border border-white/10">
                          <img src={m.photo as string} alt={m.title} className="w-full h-40 object-cover" />
                        </div>
                      )}
                      <p className="text-sm text-slate-400 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </div>
              </RevealSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── Skills ─── */
function Skills() {
  const skillGroups = [
    {
      title: 'Content & Production',
      icon: <PenTool className="w-5 h-5" />,
      skills: [
        'News Gathering & Reporting',
        'Video Planning & Shooting',
        'Post-Production Editing',
        'Voice-over & Narration',
        'All-Media Program Planning',
      ],
    },
    {
      title: 'Operations & Analytics',
      icon: <BarChart3 className="w-5 h-5" />,
      skills: [
        'Multi-Platform Account Ops (Xiaohongshu, Douyin)',
        'User Feedback Analysis',
        'SOP Design & Optimization',
        'Content Performance Tracking',
        'Brand Matrix Strategy',
      ],
    },
    {
      title: 'Languages',
      icon: <Globe className="w-5 h-5" />,
      skills: [
        'Mandarin — Proficient (93.5/100)',
        'English — Fluent (IELTS 6.0)',
        'Cross-cultural Communication',
        'Bilingual Content Creation',
      ],
    },
    {
      title: 'Current Focus',
      icon: <Play className="w-5 h-5" />,
      skills: [
        'Big Data & Social Media Marketing',
        'Digital Media Data Mining',
        'AI-Assisted Content Creation',
        'Media Management Strategy',
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 md:py-32 bg-navy-950/50">
      <div className="max-w-6xl mx-auto px-6">
        <RevealSection className="text-center mb-16">
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle mx-auto">
            A hybrid toolkit forged in newsrooms, brand war-rooms, and now AI research labs.
          </p>
        </RevealSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((g, i) => (
            <RevealSection key={g.title} delay={i * 100}>
              <div className="h-full glass rounded-xl p-6 hover:border-amber/20 transition-all duration-300 hover:-translate-y-1">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center text-amber mb-4">
                  {g.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-4">{g.title}</h3>
                <ul className="space-y-2.5">
                  {g.skills.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-slate-400">
                      <span className="w-1 h-1 rounded-full bg-amber mt-2 shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Contact ─── */
function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <RevealSection className="text-center mb-12">
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-subtitle mx-auto">
            Whether it's a content collaboration, brand strategy project, or just a conversation
            about the future of media — I'd love to hear from you.
          </p>
        </RevealSection>

        <RevealSection delay={200}>
          <div className="glass rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <a
                href="mailto:xieweiqi0728@163.com"
                className="group flex flex-col items-center text-center p-6 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center text-amber mb-4 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-sm text-slate-400 mb-1">Email</div>
                <div className="text-sm font-medium text-white break-all">xieweiqi0728@163.com</div>
              </a>

              <a
                href="tel:+85284970759"
                className="group flex flex-col items-center text-center p-6 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center text-amber mb-4 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-sm text-slate-400 mb-1">Phone</div>
                <div className="text-sm font-medium text-white">(+852) 8497 0759</div>
              </a>

              <div className="group flex flex-col items-center text-center p-6 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center text-amber mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-sm text-slate-400 mb-1">Location</div>
                <div className="text-sm font-medium text-white">Hong Kong</div>
              </div>
            </div>

            <div className="text-center">
              <a href="mailto:xieweiqi0728@163.com">
                <Button size="lg" className="bg-amber text-navy-900 hover:bg-amber-light font-semibold px-10">
                  Send an Email <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-500">
          © {new Date().getFullYear()} Wesley XIE. All rights reserved.
        </div>
        <div className="text-sm text-slate-500">
          Crafted with curiosity at Hong Kong Baptist University.
        </div>
      </div>
    </footer>
  )
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <div className="min-h-screen bg-navy-900 text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Journey />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}
