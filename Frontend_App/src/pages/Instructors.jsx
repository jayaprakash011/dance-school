import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Instructors({ user }) {
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);

  const isAdmin = user && user.role === 'Admin';

  const fetchInstructors = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/instructors');
      const data = await res.json();
      if (data.success) {
        setInstructors(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching instructors:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInstructors();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container py-3">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
            ⭐ Award-Winning Faculty
          </span>
          <h1 className="display-4 fw-bold">Master Instructors</h1>
          <p className="lead text-white-75 mb-0">
            Learn directly from certified professionals, dancers, and choreographers.
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/instructors" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-person-plus-fill me-2"></i> Manage Instructors
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-5">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Loading instructors...</p>
          </div>
        ) : instructors.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No instructors registered yet.</h4>
          </div>
        ) : (
          <div className="row g-4">
            {instructors.map((item) => (
              <div className="col-md-4" key={item._id || item.id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden text-center hover-top">
                  <div className="position-relative">
                    <img
                      src={item.photo || item.img || 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400'}
                      className="card-img-top"
                      alt={item.name}
                      style={{ height: '300px', objectFit: 'cover' }}
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400'; }}
                    />
                    <span className="badge bg-dark text-warning position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill fw-bold shadow">
                      {item.experience || '5+ Yrs Exp'}
                    </span>
                  </div>

                  <div className="card-body p-4 d-flex flex-column bg-white">
                    <h4 className="fw-bold mb-1 text-dark">{item.name}</h4>
                    <p className="text-primary fw-semibold mb-2">{item.designation || item.role}</p>
                    <span className="badge bg-light text-secondary w-fit-content mx-auto px-3 py-1 rounded-pill mb-3">
                      {item.specialization || 'Dance Master'}
                    </span>
                    <p className="text-muted small mb-4 flex-grow-1">{item.biography || item.bio || 'Passionate dance instructor dedicated to bringing out the best in students.'}</p>

                    {item.socialLinks && (
                      <div className="d-flex justify-content-center gap-3 mb-3 text-secondary fs-5">
                        {item.socialLinks.instagram && (
                          <a href={item.socialLinks.instagram} target="_blank" rel="noreferrer" className="text-danger hover-top">
                            <i className="bi bi-instagram"></i>
                          </a>
                        )}
                        {item.socialLinks.facebook && (
                          <a href={item.socialLinks.facebook} target="_blank" rel="noreferrer" className="text-primary hover-top">
                            <i className="bi bi-facebook"></i>
                          </a>
                        )}
                        {item.socialLinks.youtube && (
                          <a href={item.socialLinks.youtube} target="_blank" rel="noreferrer" className="text-danger hover-top">
                            <i className="bi bi-youtube"></i>
                          </a>
                        )}
                      </div>
                    )}

                    {isAdmin && (
                      <div className="border-top pt-3 mt-auto">
                        <Link to={`/admin/instructors?edit=${item._id}`} className="btn btn-outline-warning btn-sm rounded-pill px-3 w-100">
                          <i className="bi bi-pencil me-1"></i> Edit Details
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
