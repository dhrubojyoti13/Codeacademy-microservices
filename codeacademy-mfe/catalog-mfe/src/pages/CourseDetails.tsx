import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import type { Course } from '../types';

export default function CourseDetails() {
  const { slug } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get(`/courses/${encodeURIComponent(slug || '')}`)
      .then((r) => {
        if (active) setCourse(r.data?.data ?? r.data);
      })
      .catch((e) => {
        if (active) setError(getErrorMessage(e));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (error) {
    return (
      <main className="narrow">
        <div className="error">{error}</div>
        <Link to="/">Back to courses</Link>
      </main>
    );
  }

  if (loading || !course) {
    return <main className="narrow notice">Loading course…</main>;
  }

  return (
    <main className="narrow">
      <Link className="back-link" to="/">
        ← All courses
      </Link>
      <article className="detail-card">
        {course.thumbnailUrl && (
          <img
            className="detail-image"
            src={course.thumbnailUrl}
            alt={course.title}
          />
        )}
        <p className="eyebrow">{course.level || 'PROGRAMMING COURSE'}</p>
        <h1>{course.title}</h1>
        <p className="lead">{course.shortDescription}</p>
        <div className="detail-meta">
          <span>
            Duration:{' '}
            {course.durationWeeks ? `${course.durationWeeks} weeks` : 'Flexible'}
          </span>
          <span>Language: {course.language || 'English'}</span>
        </div>
        <div className="description">
          {course.description || course.shortDescription}
        </div>
        <div className="purchase-row">
          <div>
            <small>Course fee</small>
            <h2>
              {course.price != null
                ? `₹${Number(course.price).toLocaleString('en-IN')}`
                : 'Contact for price'}
            </h2>
          </div>
          <Link className="button primary" to={`/enroll/${course.slug}`}>
            Enroll / Purchase
          </Link>
        </div>
      </article>
    </main>
  );
}
