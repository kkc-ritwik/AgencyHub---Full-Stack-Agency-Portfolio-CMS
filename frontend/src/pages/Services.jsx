import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/api/public/services').then(setServices).catch(() => {});
  }, []);

  return (
    <section className="section page-top">
      <div className="container">
        <p className="eyebrow">Services</p>
        <h1 className="page-title">Everything you need to launch and grow</h1>
        <div className="grid grid-3">
          {services.map((s) => (
            <div className="card" key={s.id}>
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <div className="card-price">{s.priceLabel}</div>
            </div>
          ))}
        </div>
        <div className="center-cta">
          <Link to="/contact" className="btn btn-primary">Get a quote</Link>
        </div>
      </div>
    </section>
  );
}
