import { useEffect, useRef, useState } from 'react';
import './styles.css';

const WHATSAPP = 'https://wa.me/2348169448336?text=Hello%20HOSOM%20GROUP%2C%20I%27d%20like%20to%20make%20an%20enquiry.';
const services = [
  { no: '01', title: 'Construction', detail: 'Construction services and project-related solutions.', image: '/images/8f43bb3f298ec4521392d029f40ef799.jpg', label: 'PROJECT DELIVERY' },
  { no: '02', title: 'ICT equipment', detail: 'Technology equipment and ICT supply solutions.', image: '/images/3bf1706856a26bda0573369906c514fb.jpg', extra: '/images/745e40762631a2d22efb8c6d71563e2c.jpg', label: 'TECHNOLOGY & INFRASTRUCTURE' },
  { no: '03', title: 'Stationery & consumables', detail: 'Workplace essentials and recurring business supplies.', image: '/images/dfd53bdda1251952a50ef8f57334d27e.jpg', extra: '/images/ecc2c883edb1a408c787063cf545d0d8.jpg', label: 'WORKPLACE ESSENTIALS' },
  { no: '04', title: 'Medical equipment & supplies', detail: 'Equipment and supplies for healthcare environments.', image: '/images/0719eb8206e952a930e01a7a7881e7b7.jpg', extra: '/images/e0a3ed5bde2bcf070ce76bdd6c440166.jpg', label: 'HEALTHCARE EQUIPMENT' },
  { no: '05', title: 'Furniture & office equipment', detail: 'Furniture and equipment for productive workspaces.', image: '/images/7dbdfdf2cfcef9e0915fe3bcdd9ed195.jpg', extra: '/images/c5d7af0f3dd3e18d2f2a98261a7a316c.jpg', label: 'WORKSPACE SOLUTIONS' },
  { no: '06', title: 'General procurement', detail: 'Procurement support across a range of business needs.', image: null, label: 'SUPPLY & PROCUREMENT' }
];

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="HOSOM Group home">
    <img src="/images/IMG_20261216_112333_683.jpg" alt="HOSOM company logo, RC 2263265" />
  </a>;
}

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const play = () => video.play().catch(() => setVideoReady(false));
    play();
    const onReady = () => setVideoReady(true);
    video.addEventListener('canplay', onReady);
    return () => video.removeEventListener('canplay', onReady);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <header className="site-header">
      <Brand />
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><span></span><span></span></button>
      <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#businesses" onClick={closeMenu}>Our businesses</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <a className="nav-quote" href={WHATSAPP} target="_blank" rel="noreferrer" onClick={closeMenu}>Request a quote <span>↗</span></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> A DIVERSIFIED NIGERIAN BUSINESS GROUP</p>
          <h1>Redefining excellence. <em>Delivering solutions.</em></h1>
          <p className="hero-intro">From construction and procurement to technology, essential supplies and hospitality, HOSOM brings people, expertise and practical solutions together.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#businesses">Explore our businesses <span>↗</span></a>
            <a className="button button-outline" href={WHATSAPP} target="_blank" rel="noreferrer">Talk to our team</a>
          </div>
          <div className="hero-proof"><span>01 <b>GLOBAL PRIME LTD</b></span><i></i><span>02 <b>CATERING SERVICES</b></span></div>
        </div>
        <div className={`hero-film ${videoReady ? 'video-ready' : ''}`}>
          <div className="film-topline"><span>HOSOM GROUP / PROJECTS</span><span>01 — 02</span></div>
          <video ref={videoRef} className="hero-video" src="/videos/pinterest__1797371738521_Ai%20timelapse%20of%20a%20modern%20high-rise%20construction%20SD.mp4" autoPlay muted loop playsInline preload="metadata" aria-label="Construction project footage" />
          <div className="film-overlay"></div>
          <div className="film-caption"><span>BUILDING WITH PURPOSE</span><b>Ideas into reality.</b></div>
          <div className="film-index">CONSTRUCTION · PROCUREMENT · HOSPITALITY</div>
        </div>
      </section>

      <section className="trust-band"><p>ONE GROUP. <strong>DIFFERENT CAPABILITIES.</strong> A SHARED COMMITMENT TO EXCELLENCE.</p></section>

      <section className="about-section section-pad" id="about">
        <div className="section-kicker"><span>01 / WHO WE ARE</span><i></i><span>THE HOSOM STORY</span></div>
        <div className="about-grid">
          <h2>Many needs.<br/><em>One trusted group.</em></h2>
          <div className="about-copy"><p>HOSOM GROUP is the umbrella brand for a family of businesses serving organisations, institutions and individuals across different sectors.</p><p>Through HOSOM Global Prime Ltd and HOSOM Catering Services, we bring together capabilities in construction, procurement, equipment supply, catering and event management.</p><a className="under-link" href="#businesses">Discover our businesses <span>↗</span></a></div>
        </div>
      </section>

      <section className="business-section section-pad" id="businesses">
        <div className="section-kicker"><span>02 / OUR BUSINESSES</span><i></i><span>CONNECTED BY ONE STANDARD</span></div>
        <div className="business-heading"><h2>Distinct businesses.<br/><em>Shared ambition.</em></h2><p>Two focused businesses working under the HOSOM GROUP identity, each with its own area of expertise.</p></div>
        <div className="business-cards">
          <article className="business-card global-card">
            <div className="business-image global-image"><img src="/images/3bf1706856a26bda0573369906c514fb.jpg" alt="ICT server racks"/><span>HGP / 01</span></div>
            <div className="business-card-copy"><p className="eyebrow">PARENT COMPANY</p><h3>HOSOM Global<br/>Prime Ltd</h3><p>Construction, ICT equipment, medical supplies, office essentials and general procurement.</p><a href="#services" className="card-link">Explore our capabilities <span>↗</span></a></div>
          </article>
          <article className="business-card catering-card">
            <div className="business-image catering-image"><img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80" alt="Catering and event table setting"/><span>HCS / 02</span></div>
            <div className="business-card-copy"><p className="eyebrow">SUBSIDIARY BUSINESS</p><h3>HOSOM Catering<br/>Services</h3><p>Catering, hospitality and event management for business and personal occasions.</p><a href="#catering" className="card-link">Explore catering <span>↗</span></a></div>
          </article>
        </div>
        <p className="legal-note">HOSOM Global Prime Ltd (RC 2263265) is the parent company of HOSOM Catering Services.</p>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-kicker"><span>03 / WHAT WE DO</span><i></i><span>GLOBAL PRIME LTD</span></div>
        <div className="services-heading"><h2>Solutions across<br/><em>essential sectors.</em></h2><p>HOSOM Global Prime Ltd supports a broad range of organisational and operational needs.</p></div>
        <div className="service-grid">{services.map(item => <article className={`service-card ${item.image ? "has-image" : "no-image"}`} key={item.no}><div className="service-card-media">{item.image ? <><img src={item.image} alt={item.title} /><span className="service-image-number">{item.no}</span>{item.extra && <img className="service-extra-image" src={item.extra} alt={`${item.title} additional example`} />}</> : <div className="service-placeholder"><span>{item.no}</span><b>{item.title}</b><small>{item.label}</small></div>}</div><div className="service-card-copy"><span className="service-no">{item.no} / {item.label}</span><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
      </section>

      <section className="catering-section" id="catering">
        <div className="catering-visual"><div className="catering-photo"></div><span className="catering-stamp">HOSOM<br/>CATERING</span></div>
        <div className="catering-copy"><p className="eyebrow">04 / HOSPITALITY & EVENTS</p><h2>Good food.<br/><em>Memorable moments.</em></h2><p>HOSOM Catering Services brings thoughtful food and hospitality to celebrations, corporate gatherings and special occasions.</p><ul><li>Event catering</li><li>Corporate catering</li><li>Weddings and celebrations</li><li>Event management</li></ul><a className="button button-primary" href={WHATSAPP} target="_blank" rel="noreferrer">Enquire about catering <span>↗</span></a></div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-orb"></div><p className="eyebrow">LET'S WORK TOGETHER</p><h2>Have a project<br/>or a requirement?</h2><p className="cta-text">Tell us what you need. Our team will be glad to hear from you and discuss the next steps.</p><a className="button button-white" href={WHATSAPP} target="_blank" rel="noreferrer">Start a conversation <span>↗</span></a>
      </section>
    </main>

    <footer className="site-footer">
      <div className="footer-main"><Brand light/><p>Redefining Excellence.<br/>Delivering solutions across industries.</p><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp: +234 816 944 8336 ↗</a></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} HOSOM GROUP. All rights reserved.</span><span>HOSOM Global Prime Ltd · RC 2263265</span><a href="#home">Back to top ↑</a></div>
    </footer>
  </div>;
}

export default App;
