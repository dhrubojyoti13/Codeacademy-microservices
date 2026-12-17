import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../services/api';

function saveAuthSession(data: any, fallbackEmail: string) {
  const token = data?.token || data?.accessToken;
  if (!token) {
    throw new Error('JWT token missing in login response.');
  }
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

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const redirectTo =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname || '/dashboard';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', {
        email: email.trim(),
        password,
      });
      saveAuthSession(data, email.trim());
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Log in to learn.</h1>
        <p>Sign in with your student account to manage enrollments.</p>

        {error && <div className="error">{error}</div>}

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
          {busy ? 'Signing in…' : 'Log in'}
        </button>

        <p className="auth-foot muted">
          New to CodeAcademy? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </main>
  );
}
