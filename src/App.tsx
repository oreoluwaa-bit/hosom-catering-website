import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const WA = 'https://wa.me/2348169448336?text=Hello%20Hosom%2C%20I%27d%20like%20to%20make%20an%20enquiry.';
const food = [
  { title: 'Continental favourites', text: 'From beautifully crafted bites to satisfying classics, every plate is prepared to make the occasion feel special.', tag: '01 / CONTINENTAL', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=85' },
  { title: 'A little sweetness. A lot of joy.', text: 'Desserts and refreshing blends that bring colour, flavour and a lovely finishing touch to every gathering.', tag: '02 / DESSERTS & DRINKS', image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=1400&q=85' }
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Hosom home"><span className="brand-mark">✦<i>H</i></span><span><b>HOSOM</b><small>CATERING & EVENTS</small></span></a>;
}

function BurgerAnimation() {
  return <div className="burger-stage" aria-label="Illustration of burger ingredients assembling">
    <div className="burger-glow" />
    <div className="burger-piece bun-top"> <span className="sesame">· · · · · · ·</span></div>
    <div className="burger-piece lettuce" />
    <div className="burger-piece tomato" />
    <div className="burger-piece cheese" />
    <div className="burger-piece patty" />
    <div className="burger-piece bun-bottom" />
    <span className="stage-note">MADE TO BE REMEMBERED</span>
  </div>;
}

function SmoothieAnimation() {
  return <div className="smoothie-stage" aria-label="Strawberry smoothie visual">
    <div className="fruit fruit-one">✦</div><div className="fruit fruit-two">●</div><div className="fruit fruit-three">✦</div>
    <div className="glass"><div className="smoothie-liquid" /><div className="glass-straw" /><div className="glass-shine" /></div>
    <span className="stage-note">FRESHNESS IN EVERY SIP</span>
  </div>;
}

function App() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    // Keep the page still for visitors who request reduced motion.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out'
      });

      // Scroll down: separated burger ingredients assemble into one stack.
      // Scroll up: scrub reverses the same movement naturally.
      const burgerTrigger = {
        trigger: '#continental',
        start: 'top 78%',
        end: 'bottom 38%',
        scrub: 1
      };

      gsap.fromTo('.bun-top',
        { y: -112, rotation: -5 },
        { y: 0, rotation: 0, ease: 'none', scrollTrigger: burgerTrigger }
      );
      gsap.fromTo('.lettuce',
        { y: -58, rotation: -7 },
        { y: 0, rotation: 0, ease: 'none', scrollTrigger: burgerTrigger }
      );
      gsap.fromTo('.tomato',
        { y: -34, scaleX: 0.9 },
        { y: 0, scaleX: 1, ease: 'none', scrollTrigger: burgerTrigger }
      );
      gsap.fromTo('.cheese',
        { y: -18, rotation: -4 },
        { y: 0, rotation: 0, ease: 'none', scrollTrigger: burgerTrigger }
      );
      gsap.fromTo('.patty',
        { y: 28, scaleX: 0.94 },
        { y: 0, scaleX: 1, ease: 'none', scrollTrigger: burgerTrigger }
      );
      gsap.fromTo('.bun-bottom',
        { y: 48 },
        { y: 0, ease: 'none', scrollTrigger: burgerTrigger }
      );

      // Scroll down: fruit moves towards the glass and the smoothie fills.
      // Scroll up: all elements return to their separated starting positions.
      const smoothieTrigger = {
        trigger: '#sweet',
        start: 'top 78%',
        end: 'bottom 35%',
        scrub: 1
      };

      gsap.fromTo('.fruit-one',
        { x: 76, y: 34, rotation: -24, scale: 0.72 },
        { x: 0, y: 0, rotation: 0, scale: 1, ease: 'none', scrollTrigger: smoothieTrigger }
      );
      gsap.fromTo('.fruit-two',
        { x: -82, y: 62, scale: 0.72 },
        { x: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: smoothieTrigger }
      );
      gsap.fromTo('.fruit-three',
        { x: -62, y: -54, rotation: 28, scale: 0.72 },
        { x: 0, y: 0, rotation: 0, scale: 1, ease: 'none', scrollTrigger: smoothieTrigger }
      );
      gsap.fromTo('.smoothie-liquid',
        { scaleY: 0.12 },
        { scaleY: 1, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: smoothieTrigger }
      );

      gsap.from('.dish-card', {
        y: 45,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.signature', start: 'top 75%' }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return <div ref={root}>
    <header className="nav"><Brand/><nav><a href="#experience">Our experience</a><a href="#events">Event management</a><a href="#contact">Contact</a></nav><a className="nav-cta" href={WA} target="_blank" rel="noreferrer">Plan with us <span>↗</span></a></header>
    <main id="top">
      <section className="hero">
        <div className="hero-copy"><p className="eyebrow">HOSPITALITY, WITH HEART · ABUJA</p><h1>Good food.<br/><em>Beautifully</em> gathered.</h1><p className="hero-intro">Thoughtful catering and considered event management for moments worth celebrating.</p><div className="hero-actions"><a className="button button-dark" href={WA} target="_blank" rel="noreferrer">Make an enquiry <span>↗</span></a><a className="text-link" href="#experience">Explore Hosom <span>↓</span></a></div><div className="hero-foot"><span>01 — FOOD & FLAVOUR</span><span>02 — EVENTS & EXPERIENCES</span></div></div>
        <div className="hero-visual"><img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1500&q=90" alt="Beautifully arranged catering table with a selection of food"/><div className="image-caption"><span>THE ART OF HOSTING</span><b>Every detail, thoughtfully served.</b></div><div className="seal">H<br/><small>HOSOM</small></div></div>
      </section>
      <section className="intro-strip" id="experience"><span>THE HOSOM EXPERIENCE</span><p>From the first bite to the final toast, <i>we make every moment matter.</i></p><span>SCROLL TO EXPLORE ↓</span></section>
      <section className="food-section continental" id="continental"><div className="food-copy"><p className="eyebrow">{food[0].tag}</p><h2>{food[0].title}</h2><p>{food[0].text}</p><a className="text-link" href={WA} target="_blank" rel="noreferrer">Ask about our menu ↗</a></div><BurgerAnimation/></section>
      <section className="food-section sweet" id="sweet"><div className="food-copy"><p className="eyebrow">{food[1].tag}</p><h2>{food[1].title}</h2><p>{food[1].text}</p><a className="text-link" href={WA} target="_blank" rel="noreferrer">Explore desserts & drinks ↗</a></div><SmoothieAnimation/></section>
      <section className="signature"><div className="section-heading"><div><p className="eyebrow">03 / THE HOSOM TABLE</p><h2>Made for sharing.<br/><em>Made with care.</em></h2></div><p>A taste of what we do. Our signature food gallery will feature Hosom's own dishes and event photographs.</p></div><div className="dish-grid"><article className="dish-card"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85" alt="Freshly prepared colourful salad"/><span>FRESH & VIBRANT</span></article><article className="dish-card"><img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85" alt="A carefully plated meal"/><span>THOUGHTFULLY PREPARED</span></article><article className="dish-card"><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85" alt="Grilled food served for sharing"/><span>GATHER AROUND</span></article></div><p className="photo-note">These are temporary visual references. Hosom's real food photographs will replace them.</p></section>
      <section className="events" id="events"><div className="events-image"><img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1500&q=90" alt="Elegant event reception table setting"/></div><div className="events-copy"><p className="eyebrow">MORE THAN THE MENU</p><h2>We bring the<br/><em>whole occasion</em><br/>together.</h2><p>From intimate celebrations to grand occasions, Hosom helps shape the atmosphere, coordinate the details and make hosting feel effortless.</p><ul><li>Weddings & celebrations</li><li>Private parties & gatherings</li><li>Corporate events</li><li>Event coordination & catering</li></ul><a className="button button-light" href={WA} target="_blank" rel="noreferrer">Let's plan your event ↗</a></div></section>
      <section className="contact" id="contact"><p className="eyebrow">LET'S MAKE IT MEMORABLE</p><h2>Your occasion<br/>deserves <em>Hosom.</em></h2><a className="button button-dark" href={WA} target="_blank" rel="noreferrer">Chat with us on WhatsApp ↗</a><div className="contact-details"><div><small>CALL / WHATSAPP</small><a href="tel:+2348169448336">+234 816 944 8336</a></div><div><small>FIND US</small><span>Flat 94, 23 Road, Phase 1,<br/>Kado Estate, Abuja.</span></div></div></section>
    </main>
    <footer><Brand/><span>Food · Events · Experiences</span><span>© {new Date().getFullYear()} Hosom Catering Services & Event Management</span></footer>
  </div>;
}
export default App;
