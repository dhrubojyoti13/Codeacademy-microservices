import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';

function saveAuthSession(data: any, fallbackEmail: string) {
  const token = data?.token || data?.accessToken;
  if (!token) return;
  const user = {
    id: data?.userId || data?.id,
    name: data?.fullName || '',
    fullName: data?.fullName || '',
    email: data?.email || fallbackEmail,
    role: data?.role,
  };
  localStorage.setItem('codeacademy_token', token);
  localStorage.setItem('codeacademy_user', JSON.stringify(user));
  window.dispatchEvent(new Event('codeacademy:auth-changed'));
}

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password,
        dateOfBirth,
        address: address.trim(),
      };
      const { data } = await api.post('/auth/register', payload);
      saveAuthSession(data, payload.email);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">START YOUR JOURNEY</p>
        <h1>Create your account.</h1>
        <p>Register as a student to enroll in courses and track payments.</p>

        {error && <div className="error">{error}</div>}

        <label>
          Full name
          <input
            type="text"
            required
            minLength={3}
            maxLength={100}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </label>

        <label>
          Email address
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <label>
          Mobile number
          <input
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
          />
        </label>

        <label>
          Date of birth
          <input
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
          />
        </label>

        <label>
          Address
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button className="button primary full" type="submit" disabled={busy}>
          {busy ? 'Creating account…' : 'Create account'}
        </button>

        <p className="auth-foot muted">
          Already registered? <Link to="/login">Log in</Link>
        </p>
      </form>
    </main>
  );
}
