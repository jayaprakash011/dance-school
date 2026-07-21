import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNavOpen, setIsNavOpen] = useState(false);

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  const handleLogoutClick = () => {
    if (onLogout) onLogout();
    navigate('/login');
  };

  const isAdmin = user && user.role === 'Admin';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4 text-warning d-flex align-items-center gap-2" to="/">
          <span className="badge bg-warning text-dark me-1">DJD</span> Club
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-controls="navbarNav"
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isNavOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-1">
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/') && location.pathname === '/' ? 'active fw-semibold text-warning' : ''}`} to="/" onClick={() => setIsNavOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/about') ? 'active fw-semibold text-warning' : ''}`} to="/about" onClick={() => setIsNavOpen(false)}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/classes') ? 'active fw-semibold text-warning' : ''}`} to="/classes" onClick={() => setIsNavOpen(false)}>
                Classes
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/events') ? 'active fw-semibold text-warning' : ''}`} to="/events" onClick={() => setIsNavOpen(false)}>
                Events
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/gallery') ? 'active fw-semibold text-warning' : ''}`} to="/gallery" onClick={() => setIsNavOpen(false)}>
                Gallery
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/instructors') ? 'active fw-semibold text-warning' : ''}`} to="/instructors" onClick={() => setIsNavOpen(false)}>
                Instructors
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/schedule') ? 'active fw-semibold text-warning' : ''}`} to="/schedule" onClick={() => setIsNavOpen(false)}>
                Schedule
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link px-2 ${isActive('/contact') ? 'active fw-semibold text-warning' : ''}`} to="/contact" onClick={() => setIsNavOpen(false)}>
                Contact
              </Link>
            </li>

            {/* Admin Dashboard Option for Admin role */}
            {isAdmin && (
              <li className="nav-item ms-lg-1">
                <Link
                  className={`nav-link px-3 badge bg-danger text-white rounded-pill ${isActive('/admin') ? 'ring-2 ring-warning' : ''}`}
                  to="/admin"
                  onClick={() => setIsNavOpen(false)}
                >
                  <i className="bi bi-speedometer2 me-1"></i> Admin Dashboard
                </Link>
              </li>
            )}

            {user ? (
              <li className="nav-item ms-lg-3 d-flex align-items-center gap-2 mt-2 mt-lg-0">
                <span className="text-light small">
                  Hi, <strong>{user.name || user.email}</strong>{' '}
                  <span className={`badge ${user.role === 'Admin' ? 'bg-danger' : 'bg-primary'} ms-1`}>
                    {user.role}
                  </span>
                </span>
                <button onClick={handleLogoutClick} className="btn btn-outline-danger btn-sm rounded-pill px-3 ms-1">
                  Logout
                </button>
              </li>
            ) : (
              <>
                <li className="nav-item ms-lg-2">
                  <Link className={`nav-link px-3 ${isActive('/login') ? 'active fw-semibold text-warning' : ''}`} to="/login" onClick={() => setIsNavOpen(false)}>
                    Login
                  </Link>
                </li>
                <li className="nav-item ms-lg-1 mt-2 mt-lg-0">
                  <Link className="btn btn-warning btn-sm fw-semibold rounded-pill px-4" to="/sign" onClick={() => setIsNavOpen(false)}>
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
