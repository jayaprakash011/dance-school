import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    }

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

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password.';
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match.';
    }

    if (!formData.terms) {
      newErrors.terms = 'You must agree to the Terms & Conditions.';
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
      setAlert({ type: 'danger', message: 'Please correct all highlighted errors.' });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          password: formData.password,
        }),
      });


      const data = await response.json();

      if (response.ok && data.success) {
        setAlert({
          type: 'success',
          message: 'Account created successfully! Redirecting to login page...',
        });

        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } else {
        setAlert({
          type: 'danger',
          message: data.message || 'Registration failed. Please try again.',
        });
      }
    } catch (err) {
      console.error('Sign Up error:', err);
      setAlert({
        type: 'danger',
        message: 'Could not connect to backend server. Make sure server is running.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row shadow-lg rounded-4 overflow-hidden bg-white my-3 border">
        {/* Left Side: Visual Accent */}
        <div className="col-lg-6 bg-primary text-white d-none d-lg-flex flex-column justify-content-center align-items-center p-5 text-center">
          <h2 className="fw-bold mb-3">Join DJD Club</h2>
          <p className="text-white-75 mb-4">
            Become a member of DJD Club and start your dance journey with top instructors and exciting events.
          </p>
          <img
            src="/sty1.png"
            className="img-fluid rounded-4 shadow-lg border border-2 border-white"
            style={{ maxWidth: '280px', height: '220px', objectFit: 'cover' }}
            alt="Dance"
          />
        </div>

        {/* Right Side: Form */}
        <div className="col-lg-6 p-4 p-md-5">
          <h3 className="fw-bold mb-2">Create Account</h3>
          <p className="text-muted mb-4">Fill in your details below to register.</p>

          {alert && (
            <div className={`alert alert-${alert.type} alert-dismissible fade show mb-4`} role="alert">
              <strong>{alert.type === 'success' ? 'Success!' : 'Error!'}</strong> {alert.message}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-semibold">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                className={`form-control ${errors.name ? 'is-invalid' : formData.name ? 'is-valid' : ''}`}
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className={`form-control ${errors.email ? 'is-invalid' : formData.email ? 'is-valid' : ''}`}
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="phone" className="form-label fw-semibold">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                className="form-control"
                placeholder="+1 234 567 8900"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="row g-2 mb-3">
              <div className="col-md-6">
                <label htmlFor="password" className="form-label fw-semibold">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className={`form-control ${
                    errors.password ? 'is-invalid' : formData.password ? 'is-valid' : ''
                  }`}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>

              <div className="col-md-6">
                <label htmlFor="confirmPassword" className="form-label fw-semibold">
                  Confirm Password
                </label>
                <input
                  type="password"
                  id="confirmPassword"
                  className={`form-control ${
                    errors.confirmPassword ? 'is-invalid' : formData.confirmPassword ? 'is-valid' : ''
                  }`}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
              </div>
            </div>

            <div className="form-check mb-4">
              <input
                className={`form-check-input ${errors.terms ? 'is-invalid' : ''}`}
                type="checkbox"
                id="terms"
                checked={formData.terms}
                onChange={handleChange}
              />
              <label className="form-check-label text-muted small" htmlFor="terms">
                I agree to the{' '}
                <Link to="/terms" className="text-primary text-decoration-none">
                  Terms &amp; Conditions
                </Link>
              </label>
              {errors.terms && <div className="invalid-feedback d-block">{errors.terms}</div>}
            </div>

            <button type="submit" className="btn btn-success btn-lg w-100 fw-semibold rounded-3" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>

            <div className="text-center mt-4">
              <p className="text-muted mb-0">
                Already have an account?{' '}
                <Link to="/login" className="fw-bold text-primary text-decoration-none">
                  Login
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
