'use client';

import { useState } from 'react';

export default function HomePage() {
  const [vin, setVin] = useState('1HGBH41JXMN109186');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [response, setResponse] = useState(null);

  const onSearch = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const res = await fetch(`/api/documents?vin=${encodeURIComponent(vin)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load documents');
      setResponse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <div>
          <p className="eyebrow">Keyloop technical assessment</p>
          <h1>Unified Document Viewer</h1>
        </div>
        <nav className="topnav" aria-label="Primary">
          <span>VIN search</span>
          <span>Document aggregation</span>
          <span>REST API</span>
        </nav>
      </header>

      <section className="hero card glass">
        <div className="hero-copy">
          <p className="eyebrow">Scenario D</p>
          <h2>One VIN. Two systems. A single document view.</h2>
          <p className="hero-text">
            Search a vehicle identification number and retrieve consolidated documents from Sales and Service systems through a clean REST API.
          </p>

          <form onSubmit={onSearch} className="form hero-form">
            <input
              value={vin}
              onChange={(e) => setVin(e.target.value.toUpperCase())}
              placeholder="Enter VIN"
              aria-label="Enter VIN"
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Searching...' : 'Search documents'}
            </button>
          </form>

          {error && <p className="error">{error}</p>}
        </div>

        <div className="hero-panel">
          <div className="stat-card">
            <span>API route</span>
            <strong>/api/documents</strong>
          </div>
          <div className="stat-card">
            <span>Parallel sources</span>
            <strong>Sales + Service</strong>
          </div>
          <div className="stat-card">
            <span>Output</span>
            <strong>Unified list with source labels</strong>
          </div>
        </div>
      </section>

      <section className="grid-section">
        <div className="feature-grid">
          <article className="card feature-card">
            <p className="eyebrow">Architecture</p>
            <h3>Simple, readable, and easy to extend</h3>
            <p>Next.js handles both the UI and the REST endpoint in one repo, which keeps the demo lightweight and practical.</p>
          </article>
          <article className="card feature-card">
            <p className="eyebrow">Data flow</p>
            <h3>Parallel fetches with deterministic merge logic</h3>
            <p>The API requests both sources at the same time, normalizes the payload, and sorts documents by date before returning them.</p>
          </article>
          <article className="card feature-card feature-card-accent">
            <p className="eyebrow">Verification</p>
            <h3>Tested merge behavior</h3>
            <p>Core business logic is covered with tests so the aggregation remains reliable as the code grows.</p>
          </article>
        </div>
      </section>

      {response && (
        <section className="results card glass">
          <div className="results-head">
            <div>
              <p className="eyebrow">Search results</p>
              <h2>Documents for {response.vin}</h2>
            </div>
            <strong>{response.count} documents found</strong>
          </div>

          <ul className="list">
            {response.documents.map((doc) => (
              <li key={doc.id} className="listItem">
                <div>
                  <strong>{doc.title}</strong>
                  <span>{doc.type}</span>
                </div>
                <span className="source-pill">{doc.sourceSystem}</span>
                <span>{new Date(doc.createdAt).toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!response && !error && (
        <section className="results card glass">
          <p className="eyebrow">Live demo</p>
          <h2>Ready when you are</h2>
          <p className="hero-text">
            Enter a VIN to see the API aggregate document records from both systems and return a single ordered list.
          </p>
        </section>
      )}
    </main>
  );
}
