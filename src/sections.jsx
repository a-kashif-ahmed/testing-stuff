import FooterLockup from './FooterLockup.jsx';
import { useState } from "react";
import { supabase } from "./lib/supabase.js";

export function Nav() {
  return (
<header className="nav">
  <div className="container nav__inner">
    <a className="nav__logo" href="#top" aria-label="Stoic &amp; Space, home"><img src="/brand/logo-wordmark.svg" alt="" width="148" height="26" /></a>
    <nav className="nav__links" aria-label="Primary">
      <a className="nav__link" href="#work">Work</a>
      <a className="nav__link" href="#about">About</a>
      <a className="nav__link" href="#process">Process</a>
      <a className="nav__link" href="#contact">Contact</a>
      <a className="btn btn--secondary" href="#contact">Let’s talk</a>
      <button className="nav__menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    </nav>
  </div>
</header>
  );
}

export function MobileMenu() {
  return (
<div className="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
  <div className="stars" aria-hidden="true"></div>
  <div className="menu__top">
    <img src="/brand/logo-wordmark.svg" alt="Stoic &amp; Space" style={{height:'24px',width:'auto'}} />
    <button className="nav__menu-btn menu__close" type="button" style={{display:'inline-flex'}}>Close</button>
  </div>
  <ul className="menu__links">
    <li><a href="#work"><span>01</span>Work</a></li>
    <li><a href="#about"><span>03</span>About</a></li>
    <li><a href="#process"><span>04</span>Process</a></li>
    <li><a href="#contact"><span>05</span>Contact</a></li>
  </ul>
  <div className="menu__foot"><span className="label">flowlensaas@gmail.com</span><span className="label">Built steady. Sent far.</span></div>
</div>

  );
}

export function Hero() {
  return (
<section className="hero" id="top" aria-labelledby="hero-title">
    <div className="stars" aria-hidden="true"></div>
    <canvas className="hero__canvas" aria-hidden="true"></canvas>
    <div className="container hero__main">
      <p className="label hero__eyebrow">Design + development studio · Two people · One stroke</p>
      <h1 className="display hero__title" id="hero-title">
        <span className="hero__w1">We design</span>
        <span className="hero__amp" aria-hidden="true"><img className="hero__amp-fallback" src="/brand/ampersand.svg" alt="" /></span><span className="sr-only">&amp;</span>
        <span className="hero__w2">build</span>
        <em className="serif hero__w3">things that work.</em>
      </h1>
    </div>
    <div className="container hero__foot">
      <div>
        <p className="hero__lede">One of us designs the interface. One of us builds it. No handoff friction, no lost-in-translation.</p>
        <div className="hero__ctas">
          <a className="btn btn--primary" href="#contact">Start a project <span className="arrow">↗</span></a>
          <a className="btn btn--secondary" href="#work">View our work</a>
        </div>
      </div>
      <div className="hero__meta">
        <span className="label">Recent · FlowLens · Forked Mind · Zocosto</span>
        <span className="label scroll-cue"><i></i>Scroll</span>
      </div>
    </div>
  </section>
  );
}

export function Manifesto() {
  return (
<section className="manifesto" aria-label="Studio">
    <div className="container">
      <p className="label section__index">00 - Studio</p>
      <p className="manifesto__text">Two people. One stroke. A designer and a developer working as one, so the idea that leaves the first sketch is the <em className="serif">same one</em> that ships. Steady in the making, built to travel far.</p>
      <div className="manifesto__foot"><a className="btn btn--ghost" href="#process">How we work ↓</a><a className="btn btn--ghost" href="#about">Meet us ↓</a></div>
    </div>
  </section>
  );
}

export function Work() {
  return (
<section className="section" id="work" aria-labelledby="work-title">
    <div className="container">
      <div className="section__head">
        <div><p className="label section__index">01 - Work</p><h2 className="display section__title" id="work-title">Selected work</h2></div>
        <p className="label">03 projects · designed and built end to end</p>
      </div>
      <div className="work__grid">
        <article className="card card--feature" data-rise="">
          <a className="card__media" href="case-flowlens.html" data-transition="" data-cursor="view" data-cursor-label="Case study" aria-label="FlowLens case study">
            {/* FlowLens card */}
<div className="shot">
  <div className="shot__bar"><i></i><i></i><i></i><span className="label">flowlens-saas.vercel.app</span></div>
  <img className="shot__img" src="/resources/flowlens.png" alt="FlowLens dashboard" loading="lazy" />
</div>


          </a>
          <div className="card__tele"><span className="label label--bright">Obj 01 · FlowLens</span><span className="label">SaaS · <span className="tag-live">Live ↗</span></span></div>
          <div className="card__row">
            <div><h3 className="card__title">FlowLens - AI workflow copilot</h3><p className="card__desc">Observability and automation copilot for n8n, Make and Zapier: workflow graphs, version comparison, incident investigation and AI summaries.</p></div>
            <div className="card__links"><a className="btn btn--ghost" href="case-flowlens.html" data-transition="">Case study →</a><a className="btn btn--ghost" href="https://flowlens-saas.vercel.app" target="_blank" rel="noopener">Visit ↗</a></div>
          </div>
        </article>
        <article className="card" data-rise="" style={{'--i':1}}>
          <a className="card__media" href="https://forked-mind.vercel.app" target="_blank" rel="noopener" data-cursor="view" aria-label="Visit Forked Mind">
           {/* Forked Mind card */}
<div className="shot">
  <div className="shot__bar"><i></i><i></i><i></i><span className="label">forked-mind.vercel.app</span></div>
  <img className="shot__img" src="/resources/forked.png" alt="Forked Mind chess board" loading="lazy" />
</div>

{/* Zocosto card */}

          </a>
          <div className="card__tele"><span className="label label--bright">Obj 02 · Forked Mind</span><span className="label">AI tutor</span></div>
          <div><h3 className="card__title">Forked Mind - AI chess platform</h3><p className="card__desc">Human vs AI and AI vs AI chess, pairing the Stockfish engine with language models for move analysis and coaching.</p></div>
        </article>
        <article className="card" data-rise="" style={{'--i':2}}>
          <a className="card__media" href="#work" data-cursor="view" data-cursor-label="Soon" aria-label="Zocosto, case study coming soon">
           <div className="shot">
  <div className="shot__bar"><i></i><i></i><i></i><span className="label">zocosto</span></div>
  <img className="shot__img" src="/resources/zocosto.png" alt="Zocosto storefront" loading="lazy" />
</div>
          </a>
          <div className="card__tele"><span className="label label--bright">Obj 03 · Zocosto</span><span className="label">E-commerce</span></div>
          <div><h3 className="card__title">Zocosto - multi-vendor commerce</h3><p className="card__desc">Full-stack marketplace with vendor onboarding, inventory, OTP sign-in and a self-managed Linux and Nginx deployment.</p></div>
        </article>
      </div>
    </div>
  </section>
  );
}

export function Services() {
  return (
<section className="services" aria-labelledby="services-title">
    <div className="container"><p className="label section__index">02 - Services</p><h2 className="sr-only" id="services-title">Services</h2></div>
    <div className="ticker" aria-hidden="true">
      <span className="ticker__item">UI/UX Design<i className="dot"></i></span><span className="ticker__item o">Frontend Development<i className="dot"></i></span><span className="ticker__item">Web Design<i className="dot"></i></span><span className="ticker__item o">Product Thinking<i className="dot"></i></span>
    </div>
    <div className="container">
      <div className="services__list">
        <div data-rise=""><h3>UI/UX Design</h3><p>Research, flows and interfaces people understand on first use.</p></div>
        <div data-rise="" style={{'--i':1}}><h3>Frontend Development</h3><p>React and Next.js builds that match the design to the pixel.</p></div>
        <div data-rise="" style={{'--i':2}}><h3>Web Design</h3><p>Marketing sites and landing pages with motion that means something.</p></div>
        <div data-rise="" style={{'--i':3}}><h3>Product Thinking</h3><p>Deciding what to build first, and what to leave out.</p></div>
      </div>
    </div>
  </section>
  );
}

export function About() {
  return (
<section className="section" id="about" aria-labelledby="about-title">
    <div className="container">
      <div className="section__head"><div><p className="label section__index">03 - About</p><h2 className="display section__title" id="about-title">Two people, one studio.</h2></div></div>
      <div className="team">
        <article className="person" data-rise="">
          <div className="person__photo"><span aria-hidden="true">TS</span><em className="label">[Portrait - Tanishq]</em></div>
          <div className="card__tele"><span className="label label--bright">Design</span><span className="label">UI/UX</span></div>
          <h3 className="person__name">Tanishq Sharma</h3>
          <p className="person__bio">Product designer since 2023 across SaaS, web, mobile and game UI. Owns research, flows, interface and the design system.</p>
          <ul className="chips"><li className="chip">Figma</li><li className="chip">Prototyping</li><li className="chip">Design Systems</li><li className="chip">User Research</li></ul>
        </article>
        <img className="team__amp" src="/brand/ampersand.svg" alt="and" />
        <article className="person" data-rise="" style={{'--i':1}}>
          <div className="person__photo"><span aria-hidden="true">KA</span><em className="label">[Portrait - Kashif]</em></div>
          <div className="card__tele"><span className="label label--bright">Development</span><span className="label">Full stack</span></div>
          <h3 className="person__name">Kashif Ahmed A</h3>
          <p className="person__bio">Full-stack developer who turns the prototype into production: frontend, APIs and deployment.</p>
          <ul className="chips"><li className="chip">HTML/CSS</li><li className="chip">JavaScript</li><li className="chip">React</li><li className="chip">Next.js</li><li className="chip">Node.js</li><li className="chip">Express.js</li></ul>
        </article>
      </div>
    </div>
  </section>
  );
}

export function Process() {
  return (
<section className="process" id="process" aria-labelledby="process-title">
    <div className="process__track">
      <div className="process__sticky container">
        <p className="label section__index">04 - Process</p>
        <h2 className="display section__title" id="process-title">From first conversation to launch, in four stages.</h2>
        <div className="process__stage">
          <svg className="process__svg" viewBox="0 0 1200 240" aria-hidden="true">
            <defs><radialGradient id="pg"><stop offset="0" stopColor="#EAF1FF" stopOpacity=".55"/><stop offset="1" stopColor="#C9D8F2" stopOpacity="0"/></radialGradient></defs>
            <path className="traj-base" d="M0,224 C380,224 780,196 1200,16" fill="none" stroke="#262A31" strokeWidth="1" strokeDasharray="2 6"/>
            <path className="traj-done" d="M0,224 C380,224 780,196 1200,16" pathLength="1" fill="none" stroke="#C9CDD3" strokeWidth="1.2" strokeDasharray="1 2" strokeDashoffset="1"/>
            <circle className="traj-node" r="4.5"/><circle className="traj-node" r="4.5"/><circle className="traj-node" r="4.5"/><circle className="traj-node" r="4.5"/>
            <circle className="traj-glow" r="30" fill="url(#pg)"/><circle className="traj-head" r="5.5" fill="#fff"/>
          </svg>
          <ol className="process__steps" role="list">
            <li className="step"><span className="label">01</span><h3>Discover</h3><p>Goals, audience and constraints, agreed before anything is drawn.</p></li>
            <li className="step"><span className="label">02</span><h3>Design</h3><p>Wireframes first, then a clickable prototype you can test.</p></li>
            <li className="step"><span className="label">03</span><h3>Build</h3><p>Responsive development, straight from the prototype.</p></li>
            <li className="step"><span className="label">04</span><h3>Ship</h3><p>QA, launch and handover, with support after.</p></li>
          </ol>
        </div>
      </div>
    </div>
  </section>
  );
}



const services = [
  "Website",
  "Product / SaaS",
  "Design only",
  "Design + build",
];

export function Contact() {
  const [service, setService] = useState("Design + build");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Add your name.";
    }

    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Add a valid email we can reply to.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Tell us a little about the project.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || !validate()) return;

    setLoading(true);
    setStatus("");

    try {
      const { error } = await supabase
        .from("contacts")
        .insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            service_type: service,
            message: formData.message.trim(),
          },
        ]);

      if (error) throw error;

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setService("Design + build");
      setErrors({});
    } catch (error) {
      console.error("Contact submission failed:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container contact__grid">

        <div>
          <p className="label section__index">05 . Contact</p>

          <h2 className="display contact__title" id="contact-title">
            Let’s build <em className="serif">something</em> together.
          </h2>

          <p
            style={{
              marginTop: "24px",
              maxWidth: "420px",
              fontSize: "18px",
            }}
          >
            Tell us what you’re making and where it needs to go.
          </p>

          <a
            className="contact__mail"
            href="mailto:flowlensaas@gmail.com"
          >
            flowlensaas@gmail.com
          </a>
        </div>

        <form className={`form ${status === "success" ? "is-sent" : ""}`} noValidate onSubmit={handleSubmit}>

          <div className={`field ${errors.name ? "is-error" : ""}`}>

            <label htmlFor="f-name">Name</label>

            <input
              className="input"
              id="f-name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              maxLength={150}
              aria-invalid={!!errors.name}
            />

            {errors.name && (
              <span className="field__error">{errors.name}</span>
            )}
          </div>

          <div className={`field ${errors.email ? "is-error" : ""}`}>

            <label htmlFor="f-email">Email</label>

            <input
              className="input"
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              maxLength={254}
              aria-invalid={!!errors.email}
            />

            {errors.email && (
              <span className="field__error">{errors.email}</span>
            )}
          </div>

          <fieldset className="field">
            <legend>What do you need?</legend>
            <span className="m-2"></span>
            <div className="chips">
              {services.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`chip ${service === item ? "active" : ""}`}
                  aria-pressed={service === item}
                  onClick={() => setService(item)}
                  
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <div className={`field ${errors.message ? "is-error" : ""}`}>
            <label htmlFor="f-msg">What are you building?</label>

            <textarea
              className="input"
              id="f-msg"
              name="message"
              placeholder="A few lines about the project, timeline and budget."
              value={formData.message}
              onChange={handleChange}
              disabled={loading}
              maxLength={5000}
              aria-invalid={!!errors.message}
            />

            {errors.message && (
              <span className="field__error">{errors.message}</span>
            )}
            {status === "error" && (
  <p role="alert" className="form__error">
    Something went wrong. Please try again or email us directly.
  </p>
)}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <button
              className="btn btn--primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send it"}
              <span className="arrow">↗</span>
            </button>

            <p className="form__note">Or email us directly.</p>
          </div>

          {status === "success" && (
            <div className="form__done" role="status">
              <p className="label label--bright">Received</p>
              <p style={{ margin: "8px 0 0" }}>
                Thanks. We’ll get back to you soon.
              </p>
            </div>
          )}

          {status === "error" && (
            <p role="alert" className="field__error">
              Something went wrong. Please try again or email us directly.
            </p>
          )}

        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
<footer className="footer">
  <div className="stars" aria-hidden="true"></div>
  <div className="container">
    <FooterLockup />
    <div className="footer__cols">
      <div><p className="label">Navigate</p><ul><li><a href="#work">Work</a></li><li><a href="#about">About</a></li><li><a href="#process">Process</a></li><li><a href="#contact">Contact</a></li></ul></div>
      <div><p className="label">Elsewhere</p><ul><li><a href="#">LinkedIn</a></li><li><a href="#">Instagram</a></li><li><a href="#">X</a></li></ul></div>
      <div><p className="label">Say hello</p><ul><li><a href="mailto:flowlensaas@gmail.com">flowlensaas@gmail.com</a></li><li><a href="https://spacestoic.vercel.app">spacestoic.vercel.app</a></li></ul></div>
      <div><p className="label">Studio</p><ul><li>Design + development</li><li>Working remotely, worldwide</li></ul></div>
    </div>
    <div className="footer__base"><span className="label">© 2026 Stoic &amp; Space</span><span className="label label--bright">Built steady. Sent far.</span><a className="label" href="#top">Back to top ↑</a></div>
  </div>
</footer>
  );
}

export function Sweep() {
  return (
<div className="sweep" aria-hidden="true"><div className="veil"></div><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-5,105 C40,100 70,70 105,-5" pathLength="1"/></svg></div>
  );
}

