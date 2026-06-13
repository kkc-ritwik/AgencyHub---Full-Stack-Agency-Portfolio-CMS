import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useSite } from '../components/Layout.jsx';

export default function About() {
  const settings = useSite();
  const [team, setTeam] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api.get('/api/public/team').then(setTeam).catch(() => {});
    api.get('/api/public/testimonials').then(setTestimonials).catch(() => {});
  }, []);

  return (
    <>
      <section className="section page-top">
        <div className="container narrow">
          <p className="eyebrow">About us</p>
          <h1 className="page-title">{settings.tagline || 'A studio built on craft'}</h1>
          <p className="lead">{settings.aboutText}</p>
        </div>
      </section>

      <section className="section section-mist">
        <div className="container">
          <p className="eyebrow">The team</p>
          <h2 className="section-title">People behind the work</h2>
          <div className="grid grid-3">
            {team.map((m) => (
              <div className="team-card" key={m.id}>
                {m.imageUrl
                  ? <img src={m.imageUrl} alt={m.name} loading="lazy" />
                  : <div className="team-avatar">{m.name.charAt(0)}</div>}
                <h3>{m.name}</h3>
                <span className="team-role">{m.role}</span>
                <p>{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <p className="eyebrow">Client words</p>
            <h2 className="section-title">Why clients stay</h2>
            <div className="grid grid-3">
              {testimonials.map((t) => (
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
    </>
  );
}
