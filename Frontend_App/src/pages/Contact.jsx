import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Contact({ user }) {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const isAdmin = user && user.role === 'Admin';

  const fetchContact = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/contact');
      const data = await res.json();
      if (data.success) {
        setContact(data.data || null);
      }
    } catch (err) {
      console.error('Error fetching contact details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContact();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container py-3">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
            📍 Get in Touch
          </span>
          <h1 className="display-4 fw-bold">Contact DJD Club</h1>
          <p className="lead text-white-50 mb-0">
            Have questions about our classes, admissions, or performances? Reach out to us anytime!
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/contact" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-pencil-square me-2"></i> Edit Contact Details
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-5">
        <div className="row g-5">
          {/* Contact Details Card */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
              <h3 className="fw-bold mb-4 text-dark">Studio Information</h3>

              {loading ? (
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              ) : (
                <div className="vstack gap-4">
                  <div className="d-flex align-items-start gap-3">
                    <div className="bg-warning bg-opacity-10 text-warning p-3 rounded-circle fs-4">
                      <i className="bi bi-telephone-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1 text-secondary">Phone Number</h6>
                      <p className="mb-0 fs-5 text-dark fw-semibold">{contact?.phone || '+91 98765 43210'}</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle fs-4">
                      <i className="bi bi-envelope-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1 text-secondary">Email Address</h6>
                      <p className="mb-0 fs-5 text-dark fw-semibold">{contact?.email || 'contact@djdclub.com'}</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="bg-success bg-opacity-10 text-success p-3 rounded-circle fs-4">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1 text-secondary">Studio Address</h6>
                      <p className="mb-0 text-muted">{contact?.address || '123 Dance Avenue, Performing Arts District, Metro City'}</p>
                    </div>
                  </div>

                  {contact?.socialLinks && (
                    <div className="border-top pt-4">
                      <h6 className="fw-bold text-secondary mb-3">Follow Us</h6>
                      <div className="d-flex gap-3 fs-4">
                        {contact.socialLinks.instagram && (
                          <a href={contact.socialLinks.instagram} target="_blank" rel="noreferrer" className="text-danger">
                            <i className="bi bi-instagram"></i>
                          </a>
                        )}
                        {contact.socialLinks.facebook && (
                          <a href={contact.socialLinks.facebook} target="_blank" rel="noreferrer" className="text-primary">
                            <i className="bi bi-facebook"></i>
                          </a>
                        )}
                        {contact.socialLinks.youtube && (
                          <a href={contact.socialLinks.youtube} target="_blank" rel="noreferrer" className="text-danger">
                            <i className="bi bi-youtube"></i>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <h3 className="fw-bold mb-2">Send Us a Message</h3>
              <p className="text-muted mb-4">We reply to all inquiries within 24 hours.</p>

              {formSubmitted && (
                <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
                  <strong>Thank you!</strong> Your message has been sent successfully. Our team will get back to you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Full Name</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="John Doe"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Email Address</label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="name@example.com"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Your Message</label>
                  <textarea
                    className="form-control form-control-lg"
                    rows="4"
                    placeholder="Ask about class timings, fees, or private sessions..."
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-lg rounded-pill px-5 fw-bold w-100 shadow-sm">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
