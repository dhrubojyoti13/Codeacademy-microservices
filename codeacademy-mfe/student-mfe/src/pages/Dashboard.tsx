import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import api, { getErrorMessage, unwrapList } from '../services/api';
import type { Enrollment, StudentPaymentStatus, User } from '../types';

function getStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('codeacademy_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Dashboard() {
  const user = getStoredUser();
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [payments, setPayments] = useState<StudentPaymentStatus[]>([]);
  const [selectedEnrollmentId, setSelectedEnrollmentId] = useState('');
  const [txnRef, setTxnRef] = useState('');
  const [paymentMsg, setPaymentMsg] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    setError('');
    try {
      const [enrRes, payRes] = await Promise.all([
        api.get('/enrollments/my'),
        api.get('/student/payments/my').catch(() => ({ data: [] })),
      ]);
      const enrList = unwrapList<Enrollment>(enrRes.data);
      const payList = unwrapList<StudentPaymentStatus>(payRes.data);
      setEnrollments(enrList);
      setPayments(payList);

      const payable = enrList.find(
        (e) =>
          e.status === 'PENDING_PAYMENT' || e.status === 'PAYMENT_REJECTED'
      );
      if (payable && !selectedEnrollmentId) {
        setSelectedEnrollmentId(payable.id);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handlePaymentSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selectedEnrollmentId || !txnRef.trim()) return;
    setSubmitting(true);
    setPaymentMsg('');
    setError('');
    try {
      await api.post('/payments/submit', {
        enrollmentId: selectedEnrollmentId,
        transactionReference: txnRef.trim(),
      });
      setTxnRef('');
      setPaymentMsg('Payment transaction reference submitted.');
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  const payableEnrollments = enrollments.filter(
    (e) => e.status === 'PENDING_PAYMENT' || e.status === 'PAYMENT_REJECTED'
  );

  return (
    <main className="section dashboard">
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">STUDENT AREA</p>
          <h1>
            Welcome
            {user?.fullName || user?.name
              ? `, ${user.fullName || user.name}`
              : ''}
            !
          </h1>
          <p className="muted">Your enrollments and payment verification status</p>
        </div>
        <Link className="button primary" to="/">
          Browse courses
        </Link>
      </div>

      {paymentMsg && <div className="success">{paymentMsg}</div>}
      {error && <div className="error">{error}</div>}

      <section className="panel">
        <h2>My enrollments</h2>
        {enrollments.length === 0 ? (
          <p className="muted">No enrollments found yet.</p>
        ) : (
          <div className="enrollment-list">
            {enrollments.map((en, i) => (
              <article
                className="enrollment-item"
                key={en.id || en.bookingReference || i}
              >
                <div>
                  <h3>
                    {en.courseTitle || en.course?.title || 'Enrolled course'}
                  </h3>
                  <p className="muted">
                    Reference: {en.bookingReference || '—'} · Amount: ₹
                    {Number(en.amount || 0).toLocaleString('en-IN')}
                  </p>
                </div>
                <span className="status">{en.status || 'Submitted'}</span>
              </article>
            ))}
          </div>
        )}
      </section>

      {payableEnrollments.length > 0 && (
        <section className="panel dashboard-spacer">
          <h2>Submit payment reference</h2>
          <form onSubmit={handlePaymentSubmit}>
            <label>
              Enrollment
              <select
                value={selectedEnrollmentId}
                onChange={(e) => setSelectedEnrollmentId(e.target.value)}
              >
                {payableEnrollments.map((en) => (
                  <option key={en.id} value={en.id}>
                    {en.bookingReference} — {en.courseTitle || en.course?.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Transaction reference
              <input
                type="text"
                required
                maxLength={100}
                value={txnRef}
                onChange={(e) => setTxnRef(e.target.value)}
                placeholder="Enter payment reference"
              />
            </label>
            <button
              className="button primary"
              type="submit"
              disabled={submitting}
            >
              {submitting ? 'Submitting…' : 'Submit payment'}
            </button>
          </form>
        </section>
      )}

      <section className="panel dashboard-spacer">
        <h2>My payments</h2>
        {payments.length === 0 ? (
          <p className="muted">No payment submissions recorded yet.</p>
        ) : (
          <div className="enrollment-list">
            {payments.map((p) => (
              <article className="enrollment-item" key={p.paymentId}>
                <div>
                  <h3>
                    {p.courseTitle} · {p.bookingReference}
                  </h3>
                  <p className="muted">
                    Txn Ref: {p.transactionReference} · Amount: ₹
                    {Number(p.amount || 0).toLocaleString('en-IN')}
                  </p>
                  {p.adminRemarks && (
                    <p className="muted">Admin remarks: {p.adminRemarks}</p>
                  )}
                </div>
                <span className="status">{p.paymentStatus}</span>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
