import { useState, useEffect, useRef } from 'react'
import {
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
  Layers,
  Smartphone,
  Laptop,
  Mail,
  Phone,
  MapPin,
  Globe,
  Award,
  Users,
  Code2,
  Check
} from 'lucide-react'
import HeroCanvas3D from './components/HeroCanvas3D'
import CtaCanvas3D from './components/CtaCanvas3D'

// Custom robust brand SVGs
const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
)

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

// Import assets
import portfolioWeb from './assets/portfolio-web.png'
import portfolioMobile from './assets/portfolio-mobile.png'
import portfolioSoftware from './assets/portfolio-software.png'

import './App.css'

// 3D Tilt Hook with Smooth Lerp & Specular Lighting
function useTilt(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frameId
    let targetRotateX = 0
    let targetRotateY = 0
    let currentRotateX = 0
    let currentRotateY = 0
    let isHovered = false

    const handleMove = (e) => {
      isHovered = true
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const cx = rect.width / 2
      const cy = rect.height / 2
      targetRotateX = ((y - cy) / cy) * -12
      targetRotateY = ((x - cx) / cx) * 12

      const glareX = (x / rect.width) * 100
      const glareY = (y / rect.height) * 100
      el.style.setProperty('--glare-x', `${glareX}%`)
      el.style.setProperty('--glare-y', `${glareY}%`)
      el.style.setProperty('--glare-opacity', '1')
    }

    const handleLeave = () => {
      isHovered = false
      targetRotateX = 0
      targetRotateY = 0
      el.style.setProperty('--glare-opacity', '0')
    }

    const update = () => {
      currentRotateX += (targetRotateX - currentRotateX) * 0.12
      currentRotateY += (targetRotateY - currentRotateY) * 0.12

      const scale = isHovered ? 1.025 : 1
      const translateZ = isHovered ? 15 : 0

      el.style.transform = `perspective(1000px) rotateX(${currentRotateX.toFixed(2)}deg) rotateY(${currentRotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale}) translateZ(${translateZ}px)`

      frameId = requestAnimationFrame(update)
    }
    frameId = requestAnimationFrame(update)

    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      cancelAnimationFrame(frameId)
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [ref])
}

// Tilt Card wrapper
function TiltCard({ children, className = '', style }) {
  const ref = useRef(null)
  useTilt(ref)
  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{
        ...style,
        transformStyle: 'preserve-3d',
        position: 'relative'
      }}
    >
      {children}
    </div>
  )
}

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [portfolioFilter, setPortfolioFilter] = useState('all')
  const [emailInput, setEmailInput] = useState('')
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  // Testimonials Data
  const testimonials = [
    {
      quote: "Zyveron Technologies delivered our enterprise dashboard ahead of schedule. The quality of code and responsiveness of their development team was world-class.",
      name: "Marcus Vance",
      role: "CTO, NexaFlow Systems"
    },
    {
      quote: "The mobile app they developed for our fintech platform is incredibly sleek. Our users love the smooth transitions and intuitive UI. Highly recommend them!",
      name: "Sophia Chen",
      role: "VP of Product, Apex Global"
    },
    {
      quote: "From discovery to launch, the engineering quality Zyveron brought to our SaaS product was outstanding. They are true partners in development.",
      name: "David Kross",
      role: "Founder, Stratos Labs"
    }
  ]

  // Services Data
  const services = [
    {
      icon: <Laptop className="w-8 h-8" />,
      title: "Web Development",
      description: "Custom high-performance web applications built with React, Next.js, and modern backends, optimized for scale and speed.",
      features: ["Single Page Applications", "E-commerce Platforms", "SaaS Dashboards", "SEO & Performance Tuning"]
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description: "Native iOS & Android apps and cross-platform solutions built to deliver premium user experiences and robust functionality.",
      features: ["iOS & Android Development", "React Native / Flutter", "App Store Optimization", "Offline-first Capabilities"]
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Custom Enterprise Software",
      description: "Tailored enterprise solutions, API integrations, and cloud architectures designed to streamline operations and power growth.",
      features: ["Cloud Native Microservices", "API Integrations", "Database Architecture", "Legacy System Migration"]
    }
  ]

  // Portfolio Data
  const portfolioItems = [
    {
      id: 1,
      title: "Aura Analytics Dashboard",
      category: "web",
      image: portfolioWeb,
      description: "An advanced, dark-theme analytics platform for tracking real-time cloud infrastructure metrics."
    },
    {
      id: 2,
      title: "PayVolt Fintech App",
      category: "mobile",
      image: portfolioMobile,
      description: "A premium mobile banking and wallet solution with biometric security and crypto integration."
    },
    {
      id: 3,
      title: "Vortex CRM Platform",
      category: "software",
      image: portfolioSoftware,
      description: "Custom customer relationship management tool built specifically for high-growth SaaS teams."
    }
  ]

  // Scroll Event for Sticky Navbar + parallax
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setIsScrolled(y > 50)
      setScrollY(y)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto Scroll Testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  // Scroll Animation Hook
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    const animatedElements = document.querySelectorAll('.animate-on-scroll')
    animatedElements.forEach((el) => observer.observe(el))

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el))
    }
  }, [portfolioFilter])

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (emailInput.trim()) {
      setNewsletterSubscribed(true)
      setEmailInput('')
      setTimeout(() => setNewsletterSubscribed(false), 5000)
    }
  }

  // Filtered Portfolio Items
  const filteredPortfolio = portfolioFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === portfolioFilter)

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#home" className="navbar-logo">
            <img src="/logo.jpg" alt="Zyveron Technologies Logo" />
            <span>ZYVERON</span>
          </a>

          <div className="navbar-links">
            <a href="#services">Services</a>
            <a href="#about">Why Us</a>
            <a href="#work">Portfolio</a>
            <a href="#testimonials">Clients</a>
            <a href="#contact" className="btn btn-secondary navbar-cta">Get in Touch</a>
          </div>

          <button 
            className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* ===== MOBILE MENU ===== */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
        <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Why Us</a>
        <a href="#work" onClick={() => setIsMobileMenuOpen(false)}>Portfolio</a>
        <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Clients</a>
        <a href="#contact" className="btn btn-primary" onClick={() => setIsMobileMenuOpen(false)}>Get in Touch</a>
      </div>

      {/* ===== HERO ===== */}
      <header id="home" className="hero">
        <div className="hero-bg">
          <div className="hero-orb hero-orb-1" style={{ transform: `translateY(${scrollY * 0.15}px)` }}></div>
          <div className="hero-orb hero-orb-2" style={{ transform: `translateY(${scrollY * 0.08}px)` }}></div>
          <div className="hero-orb hero-orb-3" style={{ transform: `translateY(${scrollY * 0.12}px)` }}></div>
          <div className="hero-grid"></div>
          <HeroCanvas3D />
        </div>

        <div className="container">
          <div className="hero-content" style={{ transform: `translateY(${scrollY * 0.05}px)` }}>
            <div className="hero-badge">
              <span className="dot"></span>
              <span>Next-Gen Engineering</span>
            </div>
            <h1>
              We Engineer <span className="gradient-text">Digital Futures</span>
            </h1>
            <p className="hero-description">
              Zyveron Technologies designs and builds premium web apps, high-performance mobile software, and custom enterprise architectures that empower market leaders.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">
                Start Your Project <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#work" className="btn btn-secondary">
                View Our Work
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">50<span className="gold">+</span></div>
                <div className="hero-stat-label">Projects Shipped</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">99<span className="gold">%</span></div>
                <div className="hero-stat-label">Client Retention</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">12<span className="gold">h</span></div>
                <div className="hero-stat-label">Avg. Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ===== TRUST BAR ===== */}
      <section className="trust-bar">
        <div className="trust-bar-label">Trusted by fast-growing brands globally</div>
        <div className="marquee-container">
          <div className="marquee-track">
            {/* Duplicated for smooth loop */}
            <div className="marquee-item"><Award /> NEXAFLOW</div>
            <div className="marquee-item"><Globe /> APEX GLOBAL</div>
            <div className="marquee-item"><Users /> STRATOS</div>
            <div className="marquee-item"><Code2 /> VELOCITY</div>
            <div className="marquee-item"><Award /> LUMINARY</div>
            <div className="marquee-item"><Globe /> CORE TECH</div>
            {/* Duplicate */}
            <div className="marquee-item"><Award /> NEXAFLOW</div>
            <div className="marquee-item"><Globe /> APEX GLOBAL</div>
            <div className="marquee-item"><Users /> STRATOS</div>
            <div className="marquee-item"><Code2 /> VELOCITY</div>
            <div className="marquee-item"><Award /> LUMINARY</div>
            <div className="marquee-item"><Globe /> CORE TECH</div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="section services">
        <div className="container">
          <div className="section-header center animate-on-scroll">
            <span className="section-label">Expertise</span>
            <h2 className="section-title">What We Do Best</h2>
            <p className="section-subtitle">
              We leverage modern technology stacks to deliver scalable, secure, and blazing-fast applications tailored to your business needs.
            </p>
          </div>

          <div className="services-grid stagger-children">
            {services.map((service, index) => (
              <TiltCard key={index} className="service-card animate-on-scroll">
                <div className="service-card-inner" style={{ transform: 'translateZ(20px)' }}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-features">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="service-feature">
                        <Check className="w-4 h-4" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY US / ABOUT ===== */}
      <section id="about" className="section about">
        <div className="container">
          <div className="about-grid">
            <div className="about-content animate-on-scroll">
              <span className="section-label">Why Zyveron</span>
              <h2 className="section-title">Premium Design Meets Robust Engineering</h2>
              <p className="about-description">
                At Zyveron, we bridge the gap between stunning aesthetic experiences and secure, production-grade software engineering. We don't build minimum viable products; we build long-term digital assets.
              </p>

              <div className="about-features">
                <div className="about-feature">
                  <div className="about-feature-icon">
                    <CheckCircle2 />
                  </div>
                  <div>
                    <h4>Clean Code Architecture</h4>
                    <p>All our codebases are built modularly, documented, and fully tested to ensure seamless future scalability.</p>
                  </div>
                </div>

                <div className="about-feature">
                  <div className="about-feature-icon">
                    <Award />
                  </div>
                  <div>
                    <h4>Vibrant, High-End Design</h4>
                    <p>We craft eye-catching interfaces with meticulous micro-interactions, rich color gradients, and glassmorphism.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-stats animate-on-scroll">
              {[
                { number: '100%', text: 'In-house development' },
                { number: '24/7', text: 'Support availability' },
                { number: '4.9★', text: 'Average client rating' },
                { number: '15+', text: 'Tech stack specialities' },
              ].map((stat, i) => (
                <TiltCard key={i} className="stat-card stat-card-3d">
                  <div className="stat-card-front">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-text">{stat.text}</div>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PORTFOLIO / WORK ===== */}
      <section id="work" className="section portfolio">
        <div className="container">
          <div className="section-header center animate-on-scroll">
            <span className="section-label">Case Studies</span>
            <h2 className="section-title">Our Latest Work</h2>
            <p className="section-subtitle">
              Explore a handpicked selection of our most recent engineering and design challenges successfully solved.
            </p>
          </div>

          {/* Category Filter */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '40px' }} className="animate-on-scroll">
            {['all', 'web', 'mobile', 'software'].map(cat => (
              <button
                key={cat}
                onClick={() => setPortfolioFilter(cat)}
                className={`btn`}
                style={{
                  padding: '8px 20px',
                  fontSize: '0.875rem',
                  border: '1px solid var(--border)',
                  background: portfolioFilter === cat ? 'var(--gold-gradient)' : 'transparent',
                  color: portfolioFilter === cat ? '#040608' : 'var(--text-secondary)',
                  fontWeight: portfolioFilter === cat ? '600' : '400',
                  borderRadius: 'var(--radius-full)'
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="portfolio-grid stagger-children">
            {filteredPortfolio.map((item) => (
              <TiltCard key={item.id} className="portfolio-card animate-on-scroll">
                <div className="portfolio-image" style={{ transformStyle: 'preserve-3d' }}>
                  <img src={item.image} alt={item.title} />
                  <div className="portfolio-overlay-3d"></div>
                </div>
                <div className="portfolio-info">
                  <div className="portfolio-category">{item.category}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials" className="section testimonials">
        <div className="container">
          <div className="section-header center animate-on-scroll">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </div>

          <div className="testimonials-wrapper animate-on-scroll">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`testimonial-card ${index === activeTestimonial ? 'active' : ''}`}
              >
                <p className="testimonial-quote">{testimonial.quote}</p>
                <div className="testimonial-author">
                  <span className="testimonial-name">{testimonial.name}</span>
                  <span className="testimonial-role">{testimonial.role}</span>
                </div>
              </div>
            ))}

            <div className="testimonial-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`testimonial-dot ${index === activeTestimonial ? 'active' : ''}`}
                  onClick={() => setActiveTestimonial(index)}
                  aria-label={`Go to testimonial slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section">
        <div className="cta-bg">
          <div className="cta-glow"></div>
          <CtaCanvas3D />
        </div>
        <div className="container">
          <div className="cta-content animate-on-scroll">
            <h2>Ready to Build Something Extraordinary?</h2>
            <p>
              Partner with Zyveron Technologies to build modern, reliable, and beautifully functional products that scale with your ambitions.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn btn-primary">
                Let's Talk Business <ArrowRight className="w-4.5 h-4.5" />
              </a>
              <a href="#services" className="btn btn-secondary">
                Explore Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT / NEWSLETTER SECTION ===== */}
      <section id="contact" className="section contact">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px' }}>
            <div className="animate-on-scroll">
              <span className="section-label">Connect</span>
              <h2 className="section-title" style={{ marginBottom: '24px' }}>Get In Touch</h2>
              <p style={{ marginBottom: '32px' }}>
                Have an idea, project, or custom software challenge? Drop us a line and let's start shaping your digital future.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="footer-contact-item">
                  <Mail />
                  <span>zyveront@gmail.com</span>
                </div>
                <div className="footer-contact-item">
                  <Phone />
                  <span>0506764895</span>
                </div>
                <div className="footer-contact-item">
                  <MapPin />
                  <span>Accra, Ghana</span>
                </div>
              </div>
            </div>

            <div
              className="animate-on-scroll"
              style={{
                background: 'var(--liquid-glass-bg)',
                backdropFilter: 'var(--liquid-glass-blur)',
                WebkitBackdropFilter: 'var(--liquid-glass-blur)',
                border: '1px solid var(--liquid-border)',
                borderTop: '1px solid var(--liquid-border-top)',
                boxShadow: 'var(--shadow-glass)',
                padding: '40px',
                borderRadius: 'var(--radius-lg)'
              }}
            >
              <h3 style={{ marginBottom: '16px' }}>Newsletter</h3>
              <p style={{ fontSize: '0.875rem', marginBottom: '24px' }}>
                Subscribe to receive software engineering tips, tech trends, and Zyveron updates directly in your inbox.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 20px',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--bg-primary)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontSize: '0.9375rem',
                    outline: 'none'
                  }}
                />
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  {newsletterSubscribed ? 'Subscribed!' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#home" className="footer-logo">
                <img src="/logo.jpg" alt="Zyveron Technologies Logo" />
                <span>ZYVERON</span>
              </a>
              <p>
                Building premium bespoke software, web products, and high-performance apps for tomorrow's market leaders.
              </p>
              <div className="footer-social">
                <a href="https://github.com" target="_blank" aria-label="GitHub"><GithubIcon className="w-5 h-5" /></a>
                <a href="https://twitter.com" target="_blank" aria-label="Twitter"><TwitterIcon className="w-5 h-5" /></a>
                <a href="https://linkedin.com" target="_blank" aria-label="LinkedIn"><LinkedinIcon className="w-5 h-5" /></a>
              </div>
            </div>

            <div className="footer-column">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">Mobile App Dev</a></li>
                <li><a href="#services">Custom SaaS Platform</a></li>
                <li><a href="#services">API & Cloud Systems</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">Why Us</a></li>
                <li><a href="#work">Our Portfolio</a></li>
                <li><a href="#testimonials">Clients Testimonials</a></li>
                <li><a href="#contact">Contact Support</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contact</h4>
              <ul>
                <li className="footer-contact-item"><Mail className="w-4 h-4" /> zyveront@gmail.com</li>
                <li className="footer-contact-item"><Phone className="w-4 h-4" /> 0506764895</li>
                <li className="footer-contact-item"><MapPin className="w-4 h-4" /> Accra, Ghana</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Zyveron Technologies LLC. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
