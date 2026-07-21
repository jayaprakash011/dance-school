import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [role, setRole] = useState('User');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!validate()) {
      setAlert({ type: 'danger', message: 'Please fix the errors in the form.' });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
          role: role,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setAlert({
          type: 'success',
          message: `${data.message || 'Login successful!'} Redirecting to DJD Club...`,
        });

        const userData = {
          ...data.user,
          token: data.token,
        };

        localStorage.setItem('djd_token', data.token);
        localStorage.setItem('djd_user', JSON.stringify(userData));

        if (onLogin) onLogin(userData);

        setTimeout(() => {
          if (userData.role === 'Admin') {
            navigate('/admin');
          } else {
            navigate('/');
          }
        }, 1000);
      } else {
        setAlert({
          type: 'danger',
          message: data.message || 'Invalid credentials or login failed.',
        });
      }
    } catch (err) {
      console.error('Login error:', err);
      setAlert({
        type: 'danger',
        message: 'Could not connect to backend server. Please make sure the server is running on http://localhost:5000',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row bg-white shadow-lg rounded-4 overflow-hidden my-3 border">
        {/* Left Side: Form */}
        <div className="col-lg-6 p-4 p-md-5">
          <h2 className="fw-bold mb-2">Welcome Back!</h2>
          <p className="text-muted mb-4">Login to access your DJD Club dashboard &amp; sessions.</p>

          {/* Role Selector Segmented Toggle */}
          <div className="mb-4">
            <label className="form-label fw-semibold text-secondary d-block mb-2">Login Role</label>
            <div className="btn-group w-100 p-1 bg-light rounded-pill border" role="group">
              <button
                type="button"
                className={`btn rounded-pill fw-bold py-2 ${role === 'User' ? 'btn-primary shadow-sm text-white' : 'btn-light text-muted'}`}
                onClick={() => {
                  setRole('User');
                  setAlert(null);
                }}
              >
                <i className="bi bi-person-fill me-1"></i> User Role
              </button>
              <button
                type="button"
                className={`btn rounded-pill fw-bold py-2 ${role === 'Admin' ? 'btn-danger shadow-sm text-white' : 'btn-light text-muted'}`}
                onClick={() => {
                  setRole('Admin');
                  setAlert(null);
                }}
              >
                <i className="bi bi-shield-lock-fill me-1"></i> Admin Role
              </button>
            </div>
            <div className="text-center mt-2">
              <small className="text-muted">
                {role === 'Admin' ? '🔑 Default Admin: admin@djdclub.com / admin123' : '👤 Default User: user@djdclub.com / user123'}
              </small>
            </div>
          </div>

          {alert && (
            <div className={`alert alert-${alert.type} alert-dismissible fade show mb-4`} role="alert">
              <strong>{alert.type === 'success' ? 'Success!' : 'Notice:'}</strong> {alert.message}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className={`form-control form-control-lg ${
                  errors.email ? 'is-invalid' : formData.email ? 'is-valid' : ''
                }`}
                placeholder={role === 'Admin' ? 'admin@djdclub.com' : 'user@djdclub.com'}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                id="password"
                className={`form-control form-control-lg ${
                  errors.password ? 'is-invalid' : formData.password ? 'is-valid' : ''
                }`}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                <label className="form-check-label text-muted small" htmlFor="remember">
                  Remember Me
                </label>
              </div>

              <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-decoration-none small text-primary">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className={`btn btn-lg w-100 fw-semibold rounded-3 ${role === 'Admin' ? 'btn-danger' : 'btn-primary'}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Authenticating...
                </>
              ) : (
                `Login as ${role}`
              )}
            </button>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">
                Don't have an account?{' '}
                <Link to="/sign" className="fw-bold text-primary text-decoration-none">
                  Sign Up
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* Right Side: Visual Accent */}
        <div className={`col-lg-6 text-white d-none d-lg-flex flex-column justify-content-center align-items-center p-5 text-center ${role === 'Admin' ? 'bg-dark' : 'bg-primary'}`}>
          <img
            src={role === 'Admin' ? '/sty1.png' : '/sty2.webp'}
            className="img-fluid rounded-circle shadow-lg mb-4 border border-4 border-white"
            style={{ width: '200px', height: '200px', objectFit: 'cover' }}
            alt="Dance Club"
          />
          <h2 className="fw-bold">{role === 'Admin' ? 'Admin Portal' : 'Student Portal'}</h2>
          <p className="text-white-75 mt-3 max-width-350">
            {role === 'Admin'
              ? 'Manage website events, dance classes, trainers, gallery images, and studio schedules in real time.'
              : 'Join top dancing sessions, view weekly schedules, and explore our master trainers.'}
          </p>
        </div>
      </div>
    </div>
  );
}
