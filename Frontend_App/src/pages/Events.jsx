import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Events({ user }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const isAdmin = user && user.role === 'Admin';

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/events');
      const data = await res.json();
      if (data.success) {
        setEvents(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <div>
      {/* Hero Header */}
      <section className="bg-dark text-white text-center py-5">
        <div className="container py-3">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
            🎉 Upcoming Competitions &amp; Shows
          </span>
          <h1 className="display-4 fw-bold">Dance Events &amp; Workshops</h1>
          <p className="lead text-white-50 mb-0">
            Join our energetic dance battles, showcases, and master workshop sessions.
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/events" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-plus-circle-fill me-2"></i> Manage Events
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
            <p className="text-muted mt-3">Loading dance events...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No upcoming events at the moment. Stay tuned!</h4>
          </div>
        ) : (
          <div className="row g-4">
            {events.map((evt) => (
              <div className="col-lg-6" key={evt._id || evt.id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-top">
                  <div className="row g-0 h-100">
                    <div className="col-md-5 position-relative">
                      <img
                        src={evt.image || '/sty1.png'}
                        className="img-fluid h-100 w-100"
                        alt={evt.title}
                        style={{ objectFit: 'cover', minHeight: '220px' }}
                        onError={(e) => { e.target.src = '/sty1.png'; }}
                      />
                      <span className={`badge position-absolute top-0 start-0 m-3 px-3 py-2 rounded-pill ${evt.status === 'Completed' ? 'bg-secondary' : 'bg-success'}`}>
                        {evt.status || 'Upcoming'}
                      </span>
                    </div>

                    <div className="col-md-7 p-4 d-flex flex-column">
                      <span className="badge bg-primary bg-opacity-10 text-primary w-fit-content px-3 py-1 rounded-pill small mb-2 align-self-start">
                        {evt.category || 'Event'}
                      </span>
                      <h4 className="fw-bold text-dark mb-2">{evt.title}</h4>
                      <p className="text-muted small mb-3 flex-grow-1">{evt.description}</p>

                      <div className="vstack gap-2 small text-secondary mb-3">
                        <div><i className="bi bi-calendar3 text-warning me-2"></i><strong>Date:</strong> {evt.date}</div>
                        <div><i className="bi bi-clock text-info me-2"></i><strong>Time:</strong> {evt.time}</div>
                        <div><i className="bi bi-geo-alt-fill text-danger me-2"></i><strong>Venue:</strong> {evt.venue}</div>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-auto">
                        <Link to={evt.registrationLink || '/sign'} className="btn btn-warning rounded-pill px-4 fw-bold shadow-sm">
                          Register for Event
                        </Link>

                        {isAdmin && (
                          <Link to={`/admin/events?edit=${evt._id}`} className="btn btn-outline-dark btn-sm rounded-pill px-3">
                            <i className="bi bi-pencil me-1"></i> Edit
                          </Link>
                        )}
                      </div>
                    </div>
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
