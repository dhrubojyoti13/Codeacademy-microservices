import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';
import type { Course, Enrollment, PaymentSubmissionResponse } from '../types';

const qrImageUrl = (
  import.meta as ImportMeta & { env?: { VITE_PAYMENT_QR_IMAGE?: string } }
).env?.VITE_PAYMENT_QR_IMAGE;

export default function EnrollmentPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState<Course | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [transactionReference, setTransactionReference] = useState('');
  const [paymentReceipt, setPaymentReceipt] =
    useState<PaymentSubmissionResponse | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get(`/courses/${encodeURIComponent(slug || '')}`)
      .then((r) => {
        if (active) setCourse(r.data?.data ?? r.data);
      })
      .catch((e) => {
        if (active) setError(getErrorMessage(e));
      });
    return () => {
      active = false;
    };
  }, [slug]);

  async function handleCreateEnrollment(e: FormEvent) {
    e.preventDefault();
    if (!slug) return;
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/enrollments', { courseSlug: slug });
      setEnrollment(data?.data ?? data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmitPayment(e: FormEvent) {
    e.preventDefault();
    if (!enrollment?.id) return;
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/payments/submit', {
        enrollmentId: enrollment.id,
        transactionReference: transactionReference.trim(),
      });
      setPaymentReceipt(data?.data ?? data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="narrow">
      <Link className="back-link" to={`/courses/${slug || ''}`}>
        ← Back to course
      </Link>

      <div className="booking-layout">
        <div className="panel">
          <p className="eyebrow">COURSE ENROLLMENT</p>
          <h1>{course?.title || 'Loading course…'}</h1>
          {course?.shortDescription && (
            <p className="muted">{course.shortDescription}</p>
          )}

          {error && <div className="error">{error}</div>}

          {!enrollment ? (
            <form onSubmit={handleCreateEnrollment}>
              <p className="muted">
                Step 1: Create your enrollment booking reference.
              </p>
              <button
                className="button primary full"
                type="submit"
                disabled={busy || !course}
              >
                {busy ? 'Creating booking…' : 'Create enrollment request'}
              </button>
            </form>
          ) : (
            <div>
              <div className="success">
                Enrollment created. Reference:{' '}
                <strong>{enrollment.bookingReference}</strong> (Status:{' '}
                {enrollment.status})
              </div>

              {paymentReceipt ? (
                <div className="success">
                  <p>
                    Payment submitted with reference{' '}
                    <strong>{paymentReceipt.transactionReference}</strong>.
                  </p>
                  <button
                    type="button"
                    className="button primary"
                    onClick={() => navigate('/dashboard')}
                  >
                    Go to dashboard
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitPayment}>
                  <p className="muted">
                    Step 2: Complete payment and enter your transaction
                    reference below.
                  </p>
                  <label>
                    Transaction / UTR reference
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={transactionReference}
                      onChange={(e) => setTransactionReference(e.target.value)}
                      placeholder="e.g. TXN123456789"
                    />
                  </label>
                  <button
                    className="button primary full"
                    type="submit"
                    disabled={busy}
                  >
                    {busy ? 'Submitting payment…' : 'Submit payment reference'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <aside className="payment-card">
          <h2>Payment</h2>
          <p>Scan the official payment QR provided by your academy.</p>
          {qrImageUrl ? (
            <img
              className="payment-qr"
              src={qrImageUrl}
              alt="Course payment QR code"
            />
          ) : (
            <div className="qr-placeholder">
              <span>QR</span>
              <small>Set VITE_PAYMENT_QR_IMAGE in .env for your QR image</small>
            </div>
          )}
          <strong>
            {course?.price != null
              ? `Amount: ₹${Number(course.price).toLocaleString('en-IN')}`
              : 'Course fee'}
          </strong>
        </aside>
      </div>
    </main>
  );
}
