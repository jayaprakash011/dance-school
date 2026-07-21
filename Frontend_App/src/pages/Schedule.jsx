import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Schedule({ user }) {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  const isAdmin = user && user.role === 'Admin';

  const fetchSchedule = async () => {
    try {
      setLoading(true);
      const res = await fetch('https://dance-school-oye7.onrender.com/api/schedule');
      const data = await res.json();
      if (data.success) {
        setSchedule(data.data || []);
      }
    } catch (err) {
      console.error('Error fetching schedule:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white text-center py-5">
        <div className="container py-3">
          <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3">
            🗓️ Timetable &amp; Slots
          </span>
          <h1 className="display-4 fw-bold">Weekly Classes Schedule</h1>
          <p className="lead text-white-75 mb-0">
            Find the session that matches your rhythm and available timing.
          </p>

          {isAdmin && (
            <div className="mt-4">
              <Link to="/admin/schedule" className="btn btn-warning fw-bold rounded-pill px-4 shadow">
                <i className="bi bi-calendar-event-fill me-2"></i> Manage Schedule Slots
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
            <p className="text-muted mt-3">Loading schedule...</p>
          </div>
        ) : schedule.length === 0 ? (
          <div className="text-center py-5">
            <h4 className="text-muted">No schedule available right now.</h4>
          </div>
        ) : (
          <div className="table-responsive rounded-4 shadow-sm bg-white border">
            <table className="table table-hover align-middle mb-0 text-center">
              <thead className="table-dark">
                <tr>
                  <th className="py-3 fs-6">Day</th>
                  <th className="py-3 fs-6">Dance Style</th>
                  <th className="py-3 fs-6">Timing</th>
                  <th className="py-3 fs-6">Master Instructor</th>
                  <th className="py-3 fs-6">Action</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((item, index) => (
                  <tr key={item._id || index}>
                    <td className="fw-bold text-dark fs-5">{item.day}</td>
                    <td>
                      <span className="badge bg-primary px-3 py-2 rounded-pill fs-6 fw-normal">
                        {item.style}
                      </span>
                    </td>
                    <td className="text-muted fw-semibold">{item.time}</td>
                    <td className="fw-semibold text-secondary">{item.instructor}</td>
                    <td>
                      <Link to="/sign" className="btn btn-outline-warning btn-sm rounded-pill px-3 fw-bold">
                        Join Class
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
