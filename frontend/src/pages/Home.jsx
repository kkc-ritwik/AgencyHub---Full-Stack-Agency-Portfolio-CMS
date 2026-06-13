import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useSite } from '../components/Layout.jsx';

const MARQUEE = ['Web Development', 'UI/UX Design', 'E-commerce', 'Branding', 'SEO', 'Web Apps', 'Maintenance'];

export default function Home() {
  const settings = useSite();
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api.get('/api/public/services').then(setServices).catch(() => {});
    api.get('/api/public/projects').then((p) => setProjects(p.filter((x) => x.featured))).catch(() => {});
    api.get('/api/public/testimonials').then(setTestimonials).catch(() => {});
  }, []);

  const headline = settings.heroHeadline || 'Digital products, designed and shipped.';
  const words = headline.split(' ');
  const lastWord = words.pop();

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">{settings.siteName || 'AgencyHub'} — digital studio</p>
          <h1 className="hero-title">
            {words.join(' ')} <span className="outline">{lastWord}</span>
          </h1>
          <p className="hero-sub">{settings.heroSub || 'Strategy, design and engineering under one roof.'}</p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">Start a project</Link>
            <Link to="/portfolio" className="btn btn-ghost">See our work →</Link>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i}>{word} <em>✦</em></span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <p className="eyebrow">What we do</p>
          <h2 className="section-title">Services built around your goals</h2>
          <div className="grid grid-3">
            {services.slice(0, 6).map((s) => (
              <div className="card" key={s.id}>
                <div className="card-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="card-price">{s.priceLabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section section-mist">
          <div className="container">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">Recent projects</h2>
            <div className="grid grid-3">
              {projects.slice(0, 3).map((p) => (
                <Link to="/portfolio" className="project-card" key={p.id}>
                  {p.imageUrl && <img src={p.imageUrl} alt={p.title} loading="lazy" />}
                  <div className="project-meta">
                    <span className="project-cat">{p.category}</span>
                    <h3>{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <p className="eyebrow">Client words</p>
            <h2 className="section-title">What people say</h2>
            <div className="grid grid-3">
              {testimonials.slice(0, 3).map((t) => (
                <figure className="quote-card" key={t.id}>
                  <div className="quote-mark">“</div>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.authorName}</strong>
                    <span>{[t.authorRole, t.company].filter(Boolean).join(', ')}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="cta-band">
        <div className="container cta-inner">
          <h2>Have a project in mind?</h2>
          <Link to="/contact" className="btn btn-light">Let's talk →</Link>
        </div>
      </section>
    </>
  );
}
