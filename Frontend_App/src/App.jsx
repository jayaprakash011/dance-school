import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import About from './pages/About';
import Classes from './pages/Classes';
import Events from './pages/Events';
import Instructors from './pages/Instructors';
import Gallery from './pages/Gallery';
import Schedule from './pages/Schedule';
import Contact from './pages/Contact';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEvents from './pages/admin/AdminEvents';
import AdminClasses from './pages/admin/AdminClasses';
import AdminInstructors from './pages/admin/AdminInstructors';
import AdminGallery from './pages/admin/AdminGallery';
import AdminHomepage from './pages/admin/AdminHomepage';
import AdminAbout from './pages/admin/AdminAbout';
import AdminContact from './pages/admin/AdminContact';
import AdminSchedule from './pages/admin/AdminSchedule';

// Scroll to top helper on page transition
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Protected Route Guard for Admin features
function ProtectedAdminRoute({ user, children }) {
  if (!user || user.role !== 'Admin') {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('djd_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('djd_token');
    localStorage.removeItem('djd_user');
    setUser(null);
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <ScrollToTop />
      <Navbar user={user} onLogout={handleLogout} />
      <main className="flex-grow-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home user={user} />} />
          <Route path="/about" element={<About user={user} />} />
          <Route path="/classes" element={<Classes user={user} />} />
          <Route path="/events" element={<Events user={user} />} />
          <Route path="/instructors" element={<Instructors user={user} />} />
          <Route path="/gallery" element={<Gallery user={user} />} />
          <Route path="/schedule" element={<Schedule user={user} />} />
          <Route path="/contact" element={<Contact user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/sign" element={<SignUp />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminDashboard user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/events"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminEvents user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/classes"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminClasses user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/instructors"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminInstructors user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/gallery"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminGallery user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/homepage"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminHomepage user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/about"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminAbout user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/contact"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminContact user={user} />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/schedule"
            element={
              <ProtectedAdminRoute user={user}>
                <AdminSchedule user={user} />
              </ProtectedAdminRoute>
            }
          />

          {/* Fallback Catch-all Route */}
          <Route path="*" element={<Home user={user} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
