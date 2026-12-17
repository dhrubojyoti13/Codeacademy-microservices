import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        Code<span>Academy</span>
      </Link>
      <nav>
        <NavLink to="/" end>
          Courses
        </NavLink>
        {token ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            {user?.fullName && (
              <span className="nav-user">{user.fullName}</span>
            )}
            <button
              type="button"
              className="link-button"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <Link className="nav-cta" to="/register">
              Get started
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
