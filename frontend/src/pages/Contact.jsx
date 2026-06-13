import { useState } from 'react';
import { api } from '../api.js';
import { useSite } from '../components/Layout.jsx';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  const settings = useSite();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function submit() {
    if (!form.name || !form.email || !form.message) {
      setStatus({ state: 'error', text: 'Name, email and message are required.' });
      return;
    }
    setStatus({ state: 'sending', text: 'Sending…' });
    try {
      const res = await api.post('/api/public/contact', form);
      setStatus({ state: 'ok', text: res.message });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: 'error', text: err.message });
    }
  }

  return (
    <section className="section page-top">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className="page-title">Tell us about your project</h1>
          <p className="lead">Share a few details and we'll reply within one business day with next steps and a rough estimate.</p>
          <div className="contact-info">
            {settings.email && <a href={`mailto:${settings.email}`}>{settings.email}</a>}
            {settings.phone && <a href={`tel:${settings.phone}`}>{settings.phone}</a>}
            {settings.address && <span>{settings.address}</span>}
          </div>
        </div>

        <div className="form-card">
          <div className="form-row">
            <label>
              Name *
              <input value={form.name} onChange={set('name')} placeholder="Your name" />
            </label>
            <label>
              Email *
              <input type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" />
            </label>
          </div>
          <div className="form-row">
            <label>
              Phone
              <input value={form.phone} onChange={set('phone')} placeholder="+91…" />
            </label>
            <label>
              Subject
              <input value={form.subject} onChange={set('subject')} placeholder="New website, redesign…" />
            </label>
          </div>
          <label>
            Message *
            <textarea rows={6} value={form.message} onChange={set('message')} placeholder="What are you building? Timeline? Budget range?" />
          </label>
          <button className="btn btn-primary btn-full" onClick={submit} disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status.text && status.state !== 'sending' && (
            <p className={`form-status ${status.state}`}>{status.text}</p>
          )}
        </div>
      </div>
    </section>
  );
}
