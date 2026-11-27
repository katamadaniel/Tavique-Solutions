import React, { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";

const services = [
  {
    slug: "web-technology",
    number: "01",
    title: "Web & technology",
    summary: "Digital products, platforms and practical technology solutions.",
    image: "/Images/web-tech.png",
    imageAlt: "Web development tools and a laptop displaying code",
    detail:
      "We design, build and support digital platforms that help organizations serve their audiences and work more effectively.",
    capabilities: ["Website design & development", "E-commerce", "Web applications", "Maintenance & optimization"],
  },
  {
    slug: "branding-creative",
    number: "02",
    title: "Branding & creative",
    summary: "Identity systems and creative work with purpose and clarity.",
    image: "/Images/creative-branding.png",
    imageAlt: "Creative team developing a visual brand identity",
    detail:
      "We shape visual identities and communication materials that help organizations express who they are and connect with the people they serve.",
    capabilities: ["Brand identity", "Graphic design", "Corporate profiles", "Presentations & campaign assets"],
  },
  {
    slug: "video-multimedia",
    number: "03",
    title: "Video & multimedia",
    summary: "Useful, engaging visual stories for digital channels.",
    image: "/Images/multi-media.png",
    imageAlt: "Video camera and multimedia editing interface",
    detail:
      "From a first concept to a final edit, we create video and multimedia content that makes ideas easier to understand and share.",
    capabilities: ["Promotional video", "Corporate video", "Video editing", "Social media content"],
  },
  {
    slug: "digital-growth",
    number: "04",
    title: "Digital marketing",
    summary: "Digital strategy and campaigns built around real objectives.",
    image: "/Images/digital-marketing.png",
    imageAlt: "Digital marketing growth chart and campaign illustration",
    detail:
      "We help organizations reach relevant audiences and improve their digital presence through considered strategy and ongoing optimization.",
    capabilities: ["Digital strategy", "Search engine optimization", "Paid advertising", "Content & email marketing"],
  },
  {
    slug: "social-media",
    number: "05",
    title: "Social media",
    summary: "A consistent and considered presence across social channels.",
    image: "/Images/social-media.png",
    imageAlt: "Social media growth and channel illustration",
    detail:
      "We plan and manage social content to help organizations communicate consistently, engage their communities and learn from performance.",
    capabilities: ["Social strategy", "Content development", "Account management", "Community & reporting"],
  },
  {
    slug: "technology-consultancy",
    number: "06",
    title: "Technology consultancy",
    summary: "Clear advice for making confident digital decisions.",
    image: "/Images/consultancy.png",
    imageAlt: "Technology consultants collaborating around a digital product",
    detail:
      "We help teams assess their needs, make informed technology choices and plan practical improvements to their digital operations.",
    capabilities: ["Digital strategy", "Technology assessment", "Startup advisory", "Workflow improvement"],
  },
];

const industries = [
  { title: "Startups & entrepreneurship", copy: "Establish a clear digital foundation and bring new ideas to market.", image: "/Images/startups.png" },
  { title: "Small & medium businesses", copy: "Improve customer experiences, reach audiences and work more efficiently.", image: "/Images/SMEs.png" },
  { title: "Corporate organizations", copy: "Connect digital platforms and brand experiences to organizational goals.", image: "/Images/coorporate.png" },
  { title: "NGOs & development", copy: "Make programs, services and impact easier to understand and access.", image: "/Images/NGOS.png" },
  { title: "Education & training", copy: "Support learning with useful digital experiences and communication.", image: "/Images/Education.png" },
  { title: "Retail & e-commerce", copy: "Help customers discover products and move smoothly from interest to purchase.", image: "/Images/Retail.png" },
  { title: "Professional services", copy: "Make expertise clearer to find, understand and engage.", image: "/Images/Proffesions-services.png" },
  { title: "Hospitality & tourism", copy: "Inspire discovery and create simpler digital journeys for guests.", image: "/Images/Hospitality.png" },
];

const featuredWebsites = [
  {
    name: "FunPlug",
    url: "https://funplug.net",
    domain: "funplug.net",
    category: "EVENTS · BOOKING · TICKETING",
    summary: "An event platform for discovering experiences, booking talent and vendors, and selling tickets.",
    previewTitle: "Everything events.",
    previewNote: "Discover. Book. Go.",
    theme: "funplug",
  },
  {
    name: "Mara Fashion",
    url: "https://marafashion.com",
    domain: "marafashion.com",
    category: "FASHION · E-COMMERCE",
    summary: "A fashion storefront featuring African-print dresses, skirts and accessories.",
    previewTitle: "Designed for the",
    previewNote: "modern woman.",
    theme: "mara",
  },
  {
    name: "Rhode Creative",
    url: "https://rhodecreative.co.ke",
    domain: "rhodecreative.co.ke",
    category: "PR · EVENTS · CREATIVE",
    summary: "A Nairobi-based creative agency bringing together PR, events, branding and digital.",
    previewTitle: "Strategic PR",
    previewNote: "& creative impact.",
    theme: "rhode",
  },
];

const metaByPath = {
  "/": ["Tavique Solutions — Technology & Creative Innovation Studio", "Tavique Solutions is a Nairobi-based technology and creative innovation studio building digital experiences, brands and growth."],
  "/studio": ["About the Studio — Tavique Solutions", "Meet Tavique Solutions, a Nairobi-based technology and creative innovation studio."],
  "/about": ["About the Studio — Tavique Solutions", "Meet Tavique Solutions, a Nairobi-based technology and creative innovation studio."],
  "/services": ["Services — Tavique Solutions", "Explore technology, creative and digital growth services from Tavique Solutions."],
  "/work": ["Work — Tavique Solutions", "Explore published projects and case studies from Tavique Solutions."],
  "/portfolio": ["Work — Tavique Solutions", "Explore published projects and case studies from Tavique Solutions."],
  "/case-studies": ["Work — Tavique Solutions", "Explore published projects and case studies from Tavique Solutions."],
  "/industries": ["Industries — Tavique Solutions", "Digital technology and creative solutions for organizations across sectors."],
  "/insights": ["Insights — Tavique Solutions", "Perspectives on technology, creativity and digital growth."],
  "/blog": ["Insights — Tavique Solutions", "Perspectives on technology, creativity and digital growth."],
  "/contact": ["Contact — Tavique Solutions", "Start a conversation with Tavique Solutions in Nairobi, Kenya."],
  "/start-a-project": ["Start a Project — Tavique Solutions", "Tell Tavique Solutions about your next digital or creative project."],
};

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Tavique Solutions home">
      <span className="brand-glyph" aria-hidden="true"><i /><i /><i /></span>
      <span className="brand-name">TAVIQUE<span>SOLUTIONS</span></span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const navItems = [
    ["/studio", "Studio"],
    ["/services", "Services"],
    ["/work", "Work"],
    ["/industries", "Industries"],
    ["/insights", "Insights"],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
          <NavLink className="nav-contact" to="/contact">Contact</NavLink>
          <Link className="button button--small" to="/start-a-project">Start a project <Arrow diagonal /></Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Brand />
          <p>Technology and creative work for a more connected world.</p>
        </div>
        <div className="footer-links">
          <span>EXPLORE</span>
          <Link to="/studio">Studio</Link>
          <Link to="/services">Services</Link>
          <Link to="/work">Work</Link>
          <Link to="/insights">Insights</Link>
        </div>
        <div className="footer-links">
          <span>CONNECT</span>
          <Link to="/contact">Contact</Link>
          <Link to="/start-a-project">Start a project</Link>
          <span className="footer-location">Nairobi, Kenya</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} TAVIQUE SOLUTIONS</span>
        <span>TECHNOLOGY · CREATIVITY · INNOVATION</span>
      </div>
    </footer>
  );
}

function SiteLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const serviceSlug = location.pathname.startsWith("/services/")
      ? location.pathname.slice("/services/".length)
      : "";
    const currentService = services.find((service) => service.slug === serviceSlug);
    const [title, description] = currentService
      ? [`${currentService.title} — Tavique Solutions`, currentService.detail]
      : metaByPath[location.pathname] || [
      "Tavique Solutions — Technology & Creative Innovation Studio",
      "Tavique Solutions is a Nairobi-based technology and creative innovation studio.",
    ];
    document.title = title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", description);
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}

function GeometricArtwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let rotation = 0;
    let previousFrame = 0;
    let animationFrame = 0;

    function drawWire(points) {
      let frontSide = null;
      let segment = [];

      function strokeSegment() {
        if (segment.length < 2) return;
        context.beginPath();
        segment.forEach((point, index) => {
          if (index === 0) context.moveTo(point.x, point.y);
          else context.lineTo(point.x, point.y);
        });
        context.strokeStyle = frontSide ? "rgba(151, 169, 255, .76)" : "rgba(82, 107, 255, .18)";
        context.lineWidth = frontSide ? 1.25 : 0.8;
        context.stroke();
      }

      points.forEach((point) => {
        const pointIsFront = point.depth >= 0;
        if (frontSide !== null && pointIsFront !== frontSide) {
          strokeSegment();
          segment = [point];
        } else {
          segment.push(point);
        }
        frontSide = pointIsFront;
      });
      strokeSegment();
    }

    function project(latitude, longitude, centerX, centerY, radius) {
      const angle = longitude + rotation;
      const horizontalRadius = Math.cos(latitude);
      return {
        x: centerX + radius * horizontalRadius * Math.sin(angle),
        y: centerY - radius * Math.sin(latitude),
        depth: horizontalRadius * Math.cos(angle),
      };
    }

    function draw() {
      const centerX = width / 2;
      const centerY = height * 0.43;
      const radius = Math.min(width, height) * 0.31;
      context.clearRect(0, 0, width, height);

      const shadowWidth = radius * (0.78 + Math.abs(Math.sin(rotation)) * 0.08);
      const shadow = context.createRadialGradient(
        centerX,
        centerY + radius + 25,
        1,
        centerX,
        centerY + radius + 25,
        shadowWidth,
      );
      shadow.addColorStop(0, "rgba(3, 7, 17, .66)");
      shadow.addColorStop(0.55, "rgba(3, 7, 17, .28)");
      shadow.addColorStop(1, "rgba(3, 7, 17, 0)");
      context.fillStyle = shadow;
      context.beginPath();
      context.ellipse(centerX, centerY + radius + 25, shadowWidth, radius * 0.13, 0, 0, Math.PI * 2);
      context.fill();

      const sphere = context.createRadialGradient(
        centerX - radius * 0.38,
        centerY - radius * 0.42,
        radius * 0.04,
        centerX,
        centerY,
        radius * 1.08,
      );
      sphere.addColorStop(0, "#344b86");
      sphere.addColorStop(0.46, "#1d315d");
      sphere.addColorStop(0.82, "#14213d");
      sphere.addColorStop(1, "#101827");
      context.fillStyle = sphere;
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.fill();

      context.save();
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.clip();

      for (let index = 0; index < 12; index += 1) {
        const longitude = (index / 12) * Math.PI * 2;
        const points = [];
        for (let step = 0; step <= 100; step += 1) {
          const latitude = -Math.PI / 2 + (step / 100) * Math.PI;
          points.push(project(latitude, longitude, centerX, centerY, radius));
        }
        drawWire(points);
      }

      for (let index = 1; index < 9; index += 1) {
        const latitude = -Math.PI / 2 + (index / 9) * Math.PI;
        const points = [];
        for (let step = 0; step <= 160; step += 1) {
          const longitude = -Math.PI + (step / 160) * Math.PI * 2;
          points.push(project(latitude, longitude, centerX, centerY, radius));
        }
        drawWire(points);
      }
      context.restore();

      context.beginPath();
      context.arc(centerX, centerY, radius, 0, Math.PI * 2);
      context.strokeStyle = "rgba(151, 169, 255, .68)";
      context.lineWidth = 1.2;
      context.stroke();
      context.beginPath();
      context.arc(centerX, centerY, radius - 5, Math.PI * 1.12, Math.PI * 1.68);
      context.strokeStyle = "rgba(166, 183, 255, .8)";
      context.lineWidth = 2;
      context.lineCap = "round";
      context.stroke();
    }

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw();
    }

    function animate(timestamp) {
      if (previousFrame) rotation += (timestamp - previousFrame) * 0.0012;
      previousFrame = timestamp;
      draw();
      animationFrame = window.requestAnimationFrame(animate);
    }

    function syncMotion() {
      window.cancelAnimationFrame(animationFrame);
      previousFrame = 0;
      if (motionPreference.matches) {
        draw();
      } else {
        animationFrame = window.requestAnimationFrame(animate);
      }
    }

    resize();
    syncMotion();
    window.addEventListener("resize", resize);
    motionPreference.addEventListener("change", syncMotion);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      motionPreference.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div className="hero-art" role="img" aria-label="Rotating three-dimensional cobalt wireframe globe with a soft shadow">
      <span className="globe-glow" />
      <span className="globe-orbit globe-orbit--one" />
      <span className="globe-orbit globe-orbit--two" />
      <canvas className="globe-canvas" ref={canvasRef} aria-hidden="true">Rotating three-dimensional wireframe globe.</canvas>
      <span className="art-caption">CONNECTED GLOBALLY <i /> NAIROBI · 01°17′S</span>
    </div>
  );
}

function PageIntro({ label, title, copy }) {
  return (
    <div className="page-intro container">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      {copy && <p className="page-lede">{copy}</p>}
    </div>
  );
}

function SectionLabel({ children }) {
  return <p className="eyebrow section-label">{children}</p>;
}

function ProjectCallout() {
  return (
    <section className="project-callout">
      <div className="container callout-inner">
        <div>
          <SectionLabel>THE NEXT STEP</SectionLabel>
          <h2>Have an idea<br />worth building?</h2>
        </div>
        <Link className="button" to="/start-a-project">Start a conversation <Arrow diagonal /></Link>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow"><span className="signal-dot" /> NAIROBI · KENYA · EVERYWHERE</p>
            <h1>A modern technology<br />& creative<br /><span>innovation studio.</span></h1>
            <p className="hero-summary">We create digital experiences, useful technology and meaningful brands for ambitious organizations.</p>
            <Link className="button" to="/services">Explore what we do <Arrow diagonal /></Link>
            <p className="hero-index">INDEPENDENT THINKING. CONNECTED EXECUTION.</p>
          </div>
          <GeometricArtwork />
        </div>
        <div className="hero-scroll"><span>SCROLL TO DISCOVER</span><i /></div>
      </section>

      <section className="home-statement section-frame">
        <div className="container statement-grid">
          <SectionLabel>01 / THE STUDIO</SectionLabel>
          <div>
            <h2>We bring technology and creativity together to move good ideas forward.</h2>
            <div className="statement-bottom">
              <p>From strategy and design to development and digital growth, we help organizations shape what’s next—with curiosity, clarity and care.</p>
              <Link className="arrow-link" to="/studio">Meet the studio <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-services section-frame">
        <div className="container">
          <div className="section-head">
            <div><SectionLabel>02 / CAPABILITIES</SectionLabel><h2>Ideas made<br />possible.</h2></div>
            <Link className="arrow-link" to="/services">All services <Arrow /></Link>
          </div>
          <div className="home-service-grid">
            {services.map((service) => (
              <Link className="capability-card" key={service.slug} to={`/services/${service.slug}`}>
                <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
                <span>{service.number}</span><h3>{service.title}</h3><p>{service.summary}</p><Arrow diagonal />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-endnote">
        <div className="container endnote-grid">
          <span className="endnote-symbol" aria-hidden="true">T.</span>
          <div><SectionLabel>BUILT FOR WHAT’S NEXT</SectionLabel><p>Thoughtful technology. Distinctive creative. Progress with purpose.</p></div>
          <Link className="arrow-link" to="/start-a-project">Let’s make it real <Arrow diagonal /></Link>
        </div>
      </section>
    </>
  );
}

function StudioPage() {
  return (
    <>
      <PageIntro label="THE STUDIO / 01" title={<>Technology in mind.<br /><span>Creativity in motion.</span></>} copy="Tavique Solutions is an independent technology and creative innovation studio based in Nairobi, Kenya." />
      <section className="section-frame page-section">
        <div className="container split-section">
          <SectionLabel>OUR APPROACH</SectionLabel>
          <div><h2>Make the complex<br />feel possible.</h2><p>We work across technology, design, multimedia and digital growth to help organizations take their ideas further. Our approach brings business understanding and hands-on creative and technical work into one connected partnership.</p></div>
        </div>
      </section>
      <section className="principles-section">
        <div className="container principle-grid">
          <article><span>01 / MISSION</span><h3>Make digital progress more achievable for ambitious organizations.</h3></article>
          <article><span>02 / VISION</span><h3>Contribute to a more connected, capable digital future.</h3></article>
          <article><span>03 / VALUES</span><h3>Clarity. Curiosity. Craft. Partnership.</h3></article>
        </div>
      </section>
      <section className="section-frame page-section">
        <div className="container split-section founder-section">
          <SectionLabel>LEADERSHIP</SectionLabel>
          <div className="founder-profile">
            <img src="/Images/passport.jpg" alt="Daniel, Founder and Lead Technology and Digital Strategist" loading="lazy" decoding="async" />
            <div className="founder-profile__copy">
              <p className="eyebrow">FOUNDER / NAIROBI, KENYA</p>
              <h2>Daniel Katama</h2>
              <p>Computer Science graduate, certified web developer, technology startup founder and digital marketer. His practical experience spans graphic design, video editing, web development and digital marketing.</p>
              <p className="eyebrow founder-role">FOUNDER & LEAD TECHNOLOGY AND DIGITAL STRATEGIST</p>
            </div>
          </div>
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <PageIntro label="CAPABILITIES / 02" title={<>A connected set<br />of capabilities.</>} copy="Bring us a challenge, a new idea or a goal. We’ll help shape the right mix of technology and creative work around it." />
      <section className="section-frame page-section services-page">
        <div className="container service-route-grid">
          {services.map((service) => (
            <Link className="service-route-card" key={service.slug} to={`/services/${service.slug}`}>
              <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
              <span>{service.number} <Arrow diagonal /></span><h2>{service.title}</h2><p>{service.summary}</p><b>Explore capability <Arrow /></b>
            </Link>
          ))}
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}

function ServicePage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  return (
    <>
      <PageIntro label={`CAPABILITY / ${service.number}`} title={service.title} copy={service.detail} />
      <section className="service-feature">
        <div className="container">
          <figure>
            <img src={service.detailImage || service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
            <figcaption>{service.number} / {service.title.toUpperCase()}</figcaption>
          </figure>
        </div>
      </section>
      <section className="section-frame page-section">
        <div className="container split-section">
          <SectionLabel>WHAT WE CAN DO</SectionLabel>
          <div><h2>Designed around<br />your next move.</h2><p>Every engagement starts with understanding your organization and the people you want to reach. We define a focused scope and deliver work that fits your goals and context.</p></div>
        </div>
      </section>
      <section className="principles-section">
        <div className="container deliverable-grid">
          <SectionLabel>CAPABILITIES</SectionLabel>
          <ul>{service.capabilities.map((capability) => <li key={capability}>{capability}<Arrow /></li>)}</ul>
        </div>
      </section>
      <section className="section-frame page-section">
        <div className="container split-section">
          <SectionLabel>HOW WE WORK</SectionLabel>
          <div><h2>Discover. Define.<br />Make. Improve.</h2><p>We align on your objectives, agree on the right approach, build and deliver together, then help you identify what to improve next.</p><Link className="arrow-link" to="/work">Explore our work <Arrow /></Link></div>
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}

function WorkPage() {
  return (
    <>
      <PageIntro label="SELECTED WEBSITES / 03" title={<>Digital experiences.<br /><span>Out in the world.</span></>} copy="Explore live websites across events, fashion and creative services." />
      <section className="section-frame page-section website-showcase">
        <div className="container">
          <div className="website-showcase__heading">
            <SectionLabel>FEATURED WEBSITES</SectionLabel>
            <p>Visit each site to experience it firsthand.</p>
          </div>
          <div className="website-grid">
            {featuredWebsites.map((website) => (
              <article className="website-card" key={website.domain}>
                <div className={`website-preview website-preview--${website.theme}`} aria-hidden="true">
                  <div className="website-preview__browser">
                    <span className="browser-dots"><i /><i /><i /></span>
                    <span>{website.domain}</span>
                    <b>↗</b>
                  </div>
                  <div className="website-preview__message">
                    <span>{website.category}</span>
                    <h2>{website.previewTitle}<br /><em>{website.previewNote}</em></h2>
                  </div>
                  <span className="website-preview__shape" />
                  <span className="website-preview__index">LIVE WEBSITE / {website.name.toUpperCase()}</span>
                </div>
                <div className="website-card__content">
                  <p className="eyebrow">{website.category}</p>
                  <h2>{website.name}</h2>
                  <p>{website.summary}</p>
                  <a className="arrow-link" href={website.url} target="_blank" rel="noopener noreferrer">
                    Visit website <Arrow diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}

function IndustriesPage() {
  return (
    <>
      <PageIntro label="WHO WE WORK WITH / 04" title={<>Different fields.<br /><span>Shared ambition.</span></>} copy="We partner with organizations across Kenya, Africa and beyond, adapting our approach to the people and purpose behind each brief." />
      <section className="section-frame page-section">
        <div className="container industry-route-grid">
          {industries.map((industry, index) => (
            <article key={industry.title}>
              <img src={industry.image} alt="" loading="lazy" decoding="async" />
              <span>0{index + 1}</span>
              <h2>{industry.title}</h2>
              <p>{industry.copy}</p>
            </article>
          ))}
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}

function InsightsPage() {
  return (
    <>
      <PageIntro label="FIELD NOTES / 05" title={<>Ideas for a<br /><span>digital world.</span></>} copy="Perspectives on technology, creativity and building for what comes next." />
      <section className="section-frame page-section insights-empty">
        <div className="container insights-note">
          <span className="insights-mark" aria-hidden="true">✳</span>
          <div><SectionLabel>EDITORIAL SERIES / COMING SOON</SectionLabel><h2>Useful thinking<br />is on its way.</h2><p>We’re making room for considered notes from the work—on technology, creative practice and digital growth.</p><Link className="arrow-link" to="/contact">Start a conversation <Arrow /></Link></div>
        </div>
      </section>
      <ProjectCallout />
    </>
  );
}

function ContactForm() {
  const [message, setMessage] = useState("");
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service");
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const selectedServices = data.getAll("services").join(", ") || "Not specified";
    const subject = encodeURIComponent(`Project enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nOrganization: ${data.get("organization") || "Not provided"}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nCountry: ${data.get("country") || "Not provided"}\nServices: ${selectedServices}\nBudget: ${data.get("budget") || "Not provided"}\nTimeline: ${data.get("timeline") || "Not provided"}\n\nProject details:\n${data.get("details")}`,
    );

    if (!contactEmail) {
      setMessage("The form is ready, but a business inbox has not been configured. Please set VITE_CONTACT_EMAIL before launch.");
      return;
    }

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setMessage("Your email app should open with the enquiry ready to send.");
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Full name <span>*</span><input name="name" autoComplete="name" required /></label>
        <label>Organization<input name="organization" autoComplete="organization" /></label>
        <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" required /></label>
        <label>Telephone<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Country<input name="country" autoComplete="country-name" /></label>
        <label>Budget range<select name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Under KES 100,000</option><option>KES 100,000 – 500,000</option><option>KES 500,000 – 1,000,000</option><option>Over KES 1,000,000</option><option>To be discussed</option></select></label>
        <label>Timeline<select name="timeline" defaultValue=""><option value="" disabled>Select a timeline</option><option>As soon as possible</option><option>Within 1 month</option><option>1–3 months</option><option>3+ months</option><option>Flexible</option></select></label>
        <fieldset className="service-choice"><legend>Services you’re interested in</legend><div className="checkbox-grid">{services.map((service) => <label key={service.slug}><input type="checkbox" name="services" value={service.title} defaultChecked={initialService === service.slug} />{service.title}</label>)}</div></fieldset>
        <label className="form-full">Tell us about your project <span>*</span><textarea name="details" rows="5" required /></label>
      </div>
      <div className="form-bottom"><p>We’ll use these details only to respond to your enquiry.</p><button className="button" type="submit">Send project enquiry <Arrow diagonal /></button></div>
      <p className="form-message" role="status" aria-live="polite">{message}</p>
    </form>
  );
}

function ContactPage({ project = false }) {
  return (
    <>
      <PageIntro
        label={project ? "START A PROJECT / 06" : "CONTACT / 06"}
        title={project ? <>Let’s make<br /><span>something matter.</span></> : <>Start a<br /><span>conversation.</span></>}
        copy="Tell us what you’re working on and where you’d like to go. We’ll take it from there."
      />
      <section className="section-frame contact-page">
        <div className="container contact-grid">
          <aside className="contact-aside"><SectionLabel>BASED IN NAIROBI</SectionLabel><h2>Working across<br />borders.</h2><p>Serving organizations in Kenya, across Africa and internationally.</p><span className="contact-coordinate">01°17′S 36°49′E</span></aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found container">
      <SectionLabel>404 / NOT FOUND</SectionLabel>
      <h1>This page<br /><span>isn’t here.</span></h1>
      <Link className="button" to="/">Return home <Arrow /></Link>
    </section>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="studio" element={<StudioPage />} />
        <Route path="about" element={<StudioPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServicePage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="portfolio" element={<WorkPage />} />
        <Route path="case-studies" element={<WorkPage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="insights" element={<InsightsPage />} />
        <Route path="blog" element={<InsightsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="start-a-project" element={<ContactPage project />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppRoutes />
    </BrowserRouter>
  );
}
