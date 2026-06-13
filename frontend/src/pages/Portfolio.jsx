import { useEffect, useMemo, useState } from 'react';
import { api } from '../api.js';

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api.get('/api/public/projects').then(setProjects).catch(() => {});
  }, []);

  const categories = useMemo(
    () => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))],
    [projects]
  );
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="section page-top">
      <div className="container">
        <p className="eyebrow">Work</p>
        <h1 className="page-title">Projects we're proud of</h1>

        <div className="filter-row">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`chip ${filter === cat ? 'chip-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-2">
          {visible.map((p) => (
            <article className="work-card" key={p.id}>
              {p.imageUrl && <img src={p.imageUrl} alt={p.title} loading="lazy" />}
              <div className="work-body">
                <span className="project-cat">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="work-foot">
                  {p.clientName && <span>Client: {p.clientName}</span>}
                  {p.projectUrl && (
                    <a href={p.projectUrl} target="_blank" rel="noreferrer">Visit site →</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        {visible.length === 0 && <p className="empty-note">No projects in this category yet.</p>}
      </div>
    </section>
  );
}
