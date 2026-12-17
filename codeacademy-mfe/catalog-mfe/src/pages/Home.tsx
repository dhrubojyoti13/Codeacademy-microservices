import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage, unwrapList } from '../services/api';
import type { Course } from '../types';

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api
      .get('/courses')
      .then((res) => {
        if (active) setCourses(unwrapList<Course>(res.data));
      })
      .catch((err) => {
        if (active) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.language || '').toLowerCase().includes(q) ||
        (c.level || '').toLowerCase().includes(q)
    );
  }, [courses, search]);

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">LEARN • BUILD • GROW</p>
        <h1>
          Build skills.
          <br />
          <span>Build your future.</span>
        </h1>
        <p>
          Practical programming courses designed to help you become a confident
          developer.
        </p>
        <a className="button primary" href="#courses">
          Explore courses
        </a>
      </section>

      <section id="courses" className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">COURSE CATALOG</p>
            <h2>Explore our courses</h2>
          </div>
          <input
            type="search"
            className="search-input"
            placeholder="Filter by title, language, or level..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {busy ? (
          <p className="notice">Loading courses…</p>
        ) : error ? (
          <div className="error">{error}</div>
        ) : filtered.length === 0 ? (
          <p className="notice">No matching courses found.</p>
        ) : (
          <div className="course-grid">
            {filtered.map((c, i) => (
              <article className="course-card" key={c.id || c.slug || i}>
                {c.thumbnailUrl ? (
                  <img
                    className="course-image"
                    src={c.thumbnailUrl}
                    alt={c.title}
                  />
                ) : (
                  <div className="course-image image-placeholder">&lt;/&gt;</div>
                )}
                <div className="course-content">
                  <div className="course-meta">
                    <span>{c.level || 'Programming'}</span>
                    <span>
                      {c.durationWeeks ? `${c.durationWeeks} weeks` : ''}
                    </span>
                  </div>
                  <h3>{c.title}</h3>
                  <p>
                    {c.shortDescription ||
                      c.description ||
                      'Learn practical skills through structured lessons and projects.'}
                  </p>
                  <div className="course-bottom">
                    <strong>
                      {c.price != null
                        ? `₹${Number(c.price).toLocaleString('en-IN')}`
                        : 'See course'}
                    </strong>
                    <Link className="button small" to={`/courses/${c.slug}`}>
                      View course →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
