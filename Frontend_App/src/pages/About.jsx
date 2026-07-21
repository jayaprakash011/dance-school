import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function About({ user }) {
  const [about, setAbout] = useState(null);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  const isAdmin = user && user.role === 'Admin';

  useEffect(() => {
    fetch('https://dance-school-oye7.onrender.com/api/about')
      .then((res) => res.json())
      .then((data) => { if (data.success) setAbout(data.data); })
      .catch((err) => console.error(err));

    fetch('https://dance-school-oye7.onrender.com/api/instructors')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data.length > 0) setTrainers(data.data);
        else {
          setTrainers([
            {
              name: 'Rahul Kumar',
              designation: 'Hip-Hop & Urban Choreographer',
              photo: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400'
            },
            {
              name: 'Anjali Sharma',
              designation: 'Classical & Fusion Dance Master',
              photo: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=400&h=400'
            },
            {
              name: 'Vikram Singh',
              designation: 'Contemporary & Expressive Artist',
              photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400'
            }
          ]);
        }
      })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  const stats = about?.statistics || [
    { number: '500+', label: 'Active Students', color: 'text-primary' },
    { number: '20+', label: 'Professional Trainers', color: 'text-success' },
    { number: '50+', label: 'Competitions Won', color: 'text-danger' },
    { number: '10+', label: 'Years Experience', color: 'text-warning' }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container py-3">
          <h1 className="display-4 fw-bold">{about?.aboutTitle || 'About DJD Club'}</h1>
          <p className="lead text-white-75 mb-0">
            {about?.subtitle || 'Inspiring dancers, building confidence, and creating unforgettable performances.'}
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/about" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-pencil-square me-1"></i> Edit About Page Content
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Story Section */}
      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-md-6">
            <img
              src={about?.image || '/dj.webp'}
              className="img-fluid rounded-4 shadow"
              alt="DJD Club Studio"
              style={{ width: '100%', maxHeight: '380px', objectFit: 'cover' }}
              onError={(e) => { e.target.src = '/dj.webp'; }}
            />
          </div>
          <div className="col-md-6">
            <span className="badge bg-primary px-3 py-2 rounded-pill mb-2">Our Legacy</span>
            <h2 className="fw-bold mb-3">Who We Are</h2>
            <p className="text-secondary fs-5">
              {about?.description || 'DJD Club is a passionate dance academy dedicated to nurturing artistic movement for dancers of all age groups and experience levels.'}
            </p>
            <p className="text-muted">
              {about?.history || 'We offer structured training in Hip-Hop, Classical, Contemporary, Freestyle, and Fusion dance styles. Our instructors focus on technique, musicality, stage presence, and confidence.'}
            </p>
            <Link to="/sign" className="btn btn-primary px-4 py-2 rounded-pill fw-semibold shadow-sm">
              Join Our Academy
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="bg-white py-5 border-top border-bottom">
        <div className="container">
          <div className="row text-center g-4">
            {stats.map((item, idx) => (
              <div className="col-md-3 col-6" key={idx}>
                <h1 className={`display-4 fw-bold ${item.color || 'text-primary'} mb-1`}>{item.number}</h1>
                <p className="fw-semibold text-muted mb-0">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="container py-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="card shadow-sm h-100 border-0 p-4 rounded-4 bg-light">
              <div className="card-body">
                <div className="d-inline-flex bg-primary text-white p-3 rounded-3 mb-3">
                  🎯
                </div>
                <h3 className="fw-bold">Our Mission</h3>
                <p className="text-muted mb-0 fs-5">
                  {about?.mission || 'To inspire every student through dance by offering world-class training, instilling creative discipline, and fostering a supportive community.'}
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm h-100 border-0 p-4 rounded-4 bg-light">
              <div className="card-body">
                <div className="d-inline-flex bg-success text-white p-3 rounded-3 mb-3">
                  🚀
                </div>
                <h3 className="fw-bold">Our Vision</h3>
                <p className="text-muted mb-0 fs-5">
                  {about?.vision || 'To be recognized as a premier international dance institution empowering performers to express themselves on global stages.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Trainers */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Meet Our Master Trainers</h2>
            <p className="text-muted">Guided by industry leaders and experienced choreographers.</p>
          </div>

          <div className="row g-4">
            {trainers.map((t, idx) => (
              <div className="col-md-4" key={idx}>
                <div className="card shadow-sm text-center border-0 rounded-4 overflow-hidden h-100">
                  <img
                    src={t.photo || t.img || 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400'}
                    className="card-img-top"
                    alt={t.name}
                    style={{ height: '280px', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400'; }}
                  />
                  <div className="card-body p-4 bg-white">
                    <h5 className="fw-bold mb-1">{t.name}</h5>
                    <p className="text-primary fw-medium mb-0">{t.designation || t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
