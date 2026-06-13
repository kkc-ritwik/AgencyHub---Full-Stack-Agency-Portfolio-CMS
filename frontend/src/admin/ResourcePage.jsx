import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';

/**
 * Generic CRUD page driven by a config object (see resources.js).
 * Renders a table of records plus a modal form for create/edit.
 */
export default function ResourcePage({ config }) {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null); // null = closed, {} = new, {...} = edit
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    api.get(config.endpoint).then(setItems).catch((e) => setError(e.message));
  }, [config.endpoint]);

  useEffect(load, [load]);

  function openNew() {
    setEditing({ ...config.defaults });
  }

  async function save() {
    setBusy(true);
    setError('');
    try {
      if (editing.id) await api.put(`${config.endpoint}/${editing.id}`, editing);
      else await api.post(config.endpoint, editing);
      setEditing(null);
      load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete "${item[config.columns[0]] || 'this record'}"? This cannot be undone.`)) return;
    try {
      await api.delete(`${config.endpoint}/${item.id}`);
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  function renderCell(value) {
    if (typeof value === 'boolean') return value ? '✓' : '—';
    if (value === null || value === undefined || value === '') return '—';
    return String(value);
  }

  return (
    <div>
      <div className="admin-header">
        <h1>{config.title}</h1>
        <button className="btn btn-primary" onClick={openNew}>+ Add {config.title.replace(/s$/, '').toLowerCase()}</button>
      </div>
      {error && <p className="form-status error">{error}</p>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {config.columns.map((c) => <th key={c}>{labelOf(config, c)}</th>)}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                {config.columns.map((c) => <td key={c}>{renderCell(item[c])}</td>)}
                <td className="row-actions">
                  <button onClick={() => setEditing({ ...item })}>Edit</button>
                  <button className="danger" onClick={() => remove(item)}>Delete</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={config.columns.length + 1} className="empty-note">
                Nothing here yet. Add your first record to show it on the site.
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing.id ? 'Edit' : 'New'} {config.title.replace(/s$/, '').toLowerCase()}</h2>
            {config.fields.map((f) => (
              <label key={f.name} className={f.type === 'checkbox' ? 'check-label' : ''}>
                {f.type === 'checkbox' ? (
                  <>
                    <input
                      type="checkbox"
                      checked={!!editing[f.name]}
                      onChange={(e) => setEditing({ ...editing, [f.name]: e.target.checked })}
                    />
                    {f.label}
                  </>
                ) : (
                  <>
                    {f.label}{f.required ? ' *' : ''}
                    {f.type === 'textarea' ? (
                      <textarea
                        rows={4}
                        value={editing[f.name] ?? ''}
                        onChange={(e) => setEditing({ ...editing, [f.name]: e.target.value })}
                      />
                    ) : (
                      <input
                        type={f.type}
                        value={editing[f.name] ?? ''}
                        onChange={(e) => setEditing({
                          ...editing,
                          [f.name]: f.type === 'number' ? Number(e.target.value) : e.target.value,
                        })}
                      />
                    )}
                  </>
                )}
              </label>
            ))}
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save} disabled={busy}>
                {busy ? 'Saving…' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function labelOf(config, column) {
  const field = config.fields.find((f) => f.name === column);
  return field ? field.label : column;
}
