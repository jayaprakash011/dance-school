(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/App.jsx
  var require_App = __commonJS({
    "src/App.jsx"() {
      var { useState, useEffect } = React;
      var { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } = ReactRouterDOM;
      function ScrollToTop() {
        const { pathname } = useLocation();
        useEffect(() => {
          window.scrollTo(0, 0);
        }, [pathname]);
        return null;
      }
      function Navbar({ user, onLogout }) {
        const location = useLocation();
        const navigate = useNavigate();
        const [isNavOpen, setIsNavOpen] = useState(false);
        const isActive = (path) => location.pathname === path;
        const handleLogoutClick = () => {
          if (onLogout) onLogout();
          navigate("/login");
        };
        return /* @__PURE__ */ React.createElement("nav", { className: "navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top" }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement(Link, { className: "navbar-brand fw-bold fs-4 text-warning d-flex align-items-center gap-2", to: "/" }, /* @__PURE__ */ React.createElement("span", { className: "badge bg-warning text-dark me-1" }, "DJD"), " Club"), /* @__PURE__ */ React.createElement(
          "button",
          {
            className: "navbar-toggler",
            type: "button",
            onClick: () => setIsNavOpen(!isNavOpen),
            "aria-controls": "navbarNav",
            "aria-expanded": isNavOpen,
            "aria-label": "Toggle navigation"
          },
          /* @__PURE__ */ React.createElement("span", { className: "navbar-toggler-icon" })
        ), /* @__PURE__ */ React.createElement("div", { className: `collapse navbar-collapse ${isNavOpen ? "show" : ""}`, id: "navbarNav" }, /* @__PURE__ */ React.createElement("ul", { className: "navbar-nav ms-auto align-items-lg-center gap-1" }, /* @__PURE__ */ React.createElement("li", { className: "nav-item" }, /* @__PURE__ */ React.createElement(
          Link,
          {
            className: `nav-link px-3 ${isActive("/") ? "active fw-semibold text-warning" : ""}`,
            to: "/",
            onClick: () => setIsNavOpen(false)
          },
          "Home"
        )), /* @__PURE__ */ React.createElement("li", { className: "nav-item" }, /* @__PURE__ */ React.createElement(
          Link,
          {
            className: `nav-link px-3 ${isActive("/about") ? "active fw-semibold text-warning" : ""}`,
            to: "/about",
            onClick: () => setIsNavOpen(false)
          },
          "About"
        )), /* @__PURE__ */ React.createElement("li", { className: "nav-item" }, /* @__PURE__ */ React.createElement(
          Link,
          {
            className: `nav-link px-3 ${isActive("/terms") ? "active fw-semibold text-warning" : ""}`,
            to: "/terms",
            onClick: () => setIsNavOpen(false)
          },
          "Terms"
        )), /* @__PURE__ */ React.createElement("li", { className: "nav-item" }, /* @__PURE__ */ React.createElement(
          Link,
          {
            className: `nav-link px-3 ${isActive("/privacy") ? "active fw-semibold text-warning" : ""}`,
            to: "/privacy",
            onClick: () => setIsNavOpen(false)
          },
          "Privacy Policy"
        )), user ? /* @__PURE__ */ React.createElement("li", { className: "nav-item ms-lg-3 d-flex align-items-center gap-2 mt-2 mt-lg-0" }, /* @__PURE__ */ React.createElement("span", { className: "text-light small" }, "Welcome, ", /* @__PURE__ */ React.createElement("strong", null, user.name || user.email)), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: handleLogoutClick,
            className: "btn btn-outline-danger btn-sm rounded-pill px-3"
          },
          "Logout"
        )) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("li", { className: "nav-item ms-lg-2" }, /* @__PURE__ */ React.createElement(
          Link,
          {
            className: `nav-link px-3 ${isActive("/login") ? "active fw-semibold text-warning" : ""}`,
            to: "/login",
            onClick: () => setIsNavOpen(false)
          },
          "Login"
        )), /* @__PURE__ */ React.createElement("li", { className: "nav-item ms-lg-1 mt-2 mt-lg-0" }, /* @__PURE__ */ React.createElement(
          Link,
          {
            className: "btn btn-warning btn-sm fw-semibold rounded-pill px-4",
            to: "/sign",
            onClick: () => setIsNavOpen(false)
          },
          "Sign Up"
        )))))));
      }
      function Footer() {
        return /* @__PURE__ */ React.createElement("footer", { className: "bg-dark text-white text-center p-4 mt-auto border-top border-secondary" }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("p", { className: "mb-2 text-white-50" }, "\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " DJD Club. All Rights Reserved."), /* @__PURE__ */ React.createElement("div", { className: "d-flex justify-content-center gap-3" }, /* @__PURE__ */ React.createElement(Link, { to: "/privacy", className: "text-white-50 text-decoration-none hover-white" }, "Privacy Policy"), /* @__PURE__ */ React.createElement("span", { className: "text-secondary" }, "|"), /* @__PURE__ */ React.createElement(Link, { to: "/terms", className: "text-white-50 text-decoration-none hover-white" }, "Terms & Conditions"))));
      }
      function Home() {
        const schedule = [
          { day: "Monday", style: "Hip-Hop", time: "5:00 PM - 7:00 PM", instructor: "Rahul Kumar" },
          { day: "Wednesday", style: "Contemporary", time: "6:00 PM - 8:00 PM", instructor: "Vikram Singh" },
          { day: "Friday", style: "Classical", time: "4:00 PM - 6:00 PM", instructor: "Anjali Sharma" },
          { day: "Sunday", style: "Freestyle", time: "10:00 AM - 12:00 PM", instructor: "Special Guest" }
        ];
        const galleryImages = [
          { src: "/sty1.png", title: "Hip Hop Vibes", tag: "Street & Beats" },
          { src: "/sty2.webp", title: "Contemporary Expression", tag: "Grace & Flow" },
          { src: "/sty3.webp", title: "Stage Performance", tag: "Live Energy" }
        ];
        return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("section", { className: "bg-dark text-white py-5 position-relative overflow-hidden" }, /* @__PURE__ */ React.createElement("div", { className: "container py-4" }, /* @__PURE__ */ React.createElement("div", { className: "row align-items-center g-5" }, /* @__PURE__ */ React.createElement("div", { className: "col-lg-6" }, /* @__PURE__ */ React.createElement("span", { className: "badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold mb-3" }, "\u{1F525} Join the Elite Dance Community"), /* @__PURE__ */ React.createElement("h1", { className: "display-4 fw-bold mb-3" }, "Dance With ", /* @__PURE__ */ React.createElement("span", { className: "text-warning" }, "Passion & Flair")), /* @__PURE__ */ React.createElement("p", { className: "lead text-white-50 mb-4" }, "Welcome to DJD Club. Master Hip-Hop, Classical, Contemporary, and Freestyle from certified, award-winning instructors."), /* @__PURE__ */ React.createElement("div", { className: "d-flex gap-3 flex-wrap" }, /* @__PURE__ */ React.createElement(Link, { to: "/sign", className: "btn btn-warning btn-lg fw-bold px-4 rounded-pill shadow-lg" }, "Join Now"), /* @__PURE__ */ React.createElement(Link, { to: "/about", className: "btn btn-outline-light btn-lg fw-semibold px-4 rounded-pill" }, "Explore Club"))), /* @__PURE__ */ React.createElement("div", { className: "col-lg-6 text-center" }, /* @__PURE__ */ React.createElement("div", { className: "position-relative d-inline-block" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: "/dance.png",
            className: "img-fluid rounded-4 shadow-lg border border-secondary border-opacity-25",
            alt: "Dance Main",
            style: { maxHeight: "420px", objectFit: "cover" }
          }
        )))))), /* @__PURE__ */ React.createElement("section", { className: "container py-5" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-5" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold" }, "Why Choose DJD Club?"), /* @__PURE__ */ React.createElement("p", { className: "text-muted" }, "Transform your movement and unleash your inner artist with our top-tier academy features.")), /* @__PURE__ */ React.createElement("div", { className: "row g-4" }, /* @__PURE__ */ React.createElement("div", { className: "col-md-4" }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm border-0 h-100 p-3 hover-top transition" }, /* @__PURE__ */ React.createElement("div", { className: "card-body text-center" }, /* @__PURE__ */ React.createElement("div", { className: "bg-warning bg-opacity-10 text-warning rounded-circle p-3 d-inline-flex mb-3 fs-2" }, "\u{1F3C6}"), /* @__PURE__ */ React.createElement("h4", { className: "fw-bold" }, "Professional Trainers"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0" }, "Learn from acclaimed dancers with years of industry and stage performance experience.")))), /* @__PURE__ */ React.createElement("div", { className: "col-md-4" }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm border-0 h-100 p-3 hover-top transition" }, /* @__PURE__ */ React.createElement("div", { className: "card-body text-center" }, /* @__PURE__ */ React.createElement("div", { className: "bg-primary bg-opacity-10 text-primary rounded-circle p-3 d-inline-flex mb-3 fs-2" }, "\u2728"), /* @__PURE__ */ React.createElement("h4", { className: "fw-bold" }, "Competitions & Events"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0" }, "Participate in regional & national dance battles, showcases, and stage choreography contests.")))), /* @__PURE__ */ React.createElement("div", { className: "col-md-4" }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm border-0 h-100 p-3 hover-top transition" }, /* @__PURE__ */ React.createElement("div", { className: "card-body text-center" }, /* @__PURE__ */ React.createElement("div", { className: "bg-success bg-opacity-10 text-success rounded-circle p-3 d-inline-flex mb-3 fs-2" }, "\u{1F3A7}"), /* @__PURE__ */ React.createElement("h4", { className: "fw-bold" }, "Modern Studio"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0" }, "Train in spacious, climate-controlled studios equipped with acoustic high-fidelity sound systems.")))))), /* @__PURE__ */ React.createElement("section", { className: "bg-light py-5" }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-4" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold" }, "Weekly Classes Schedule"), /* @__PURE__ */ React.createElement("p", { className: "text-muted" }, "Find the session that matches your rhythm and level.")), /* @__PURE__ */ React.createElement("div", { className: "table-responsive rounded-3 shadow-sm bg-white" }, /* @__PURE__ */ React.createElement("table", { className: "table table-hover align-middle mb-0 text-center" }, /* @__PURE__ */ React.createElement("thead", { className: "table-dark" }, /* @__PURE__ */ React.createElement("tr", null, /* @__PURE__ */ React.createElement("th", { className: "py-3" }, "Day"), /* @__PURE__ */ React.createElement("th", { className: "py-3" }, "Dance Style"), /* @__PURE__ */ React.createElement("th", { className: "py-3" }, "Time"), /* @__PURE__ */ React.createElement("th", { className: "py-3" }, "Instructor"))), /* @__PURE__ */ React.createElement("tbody", null, schedule.map((item, index) => /* @__PURE__ */ React.createElement("tr", { key: index }, /* @__PURE__ */ React.createElement("td", { className: "fw-bold text-dark" }, item.day), /* @__PURE__ */ React.createElement("td", null, /* @__PURE__ */ React.createElement("span", { className: "badge bg-primary px-3 py-2 rounded-pill fs-6 fw-normal" }, item.style)), /* @__PURE__ */ React.createElement("td", { className: "text-muted" }, item.time), /* @__PURE__ */ React.createElement("td", { className: "fw-semibold text-secondary" }, item.instructor)))))))), /* @__PURE__ */ React.createElement("section", { className: "container py-5" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-5" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold" }, "Life at DJD Club"), /* @__PURE__ */ React.createElement("p", { className: "text-muted" }, "Sneak peek into our energetic studio practice and live performances.")), /* @__PURE__ */ React.createElement("div", { className: "row g-4" }, galleryImages.map((img, idx) => /* @__PURE__ */ React.createElement("div", { className: "col-md-4", key: idx }, /* @__PURE__ */ React.createElement("div", { className: "card border-0 shadow-sm overflow-hidden rounded-3 position-relative" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: img.src,
            className: "card-img-top",
            alt: img.title,
            style: { height: "280px", objectFit: "cover" }
          }
        ), /* @__PURE__ */ React.createElement("div", { className: "card-body bg-white text-center" }, /* @__PURE__ */ React.createElement("span", { className: "badge bg-secondary mb-2" }, img.tag), /* @__PURE__ */ React.createElement("h5", { className: "card-title fw-bold text-dark" }, img.title))))))), /* @__PURE__ */ React.createElement("section", { className: "bg-primary text-white text-center py-5" }, /* @__PURE__ */ React.createElement("div", { className: "container py-3" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold mb-3" }, "Ready to Start Your Dance Journey?"), /* @__PURE__ */ React.createElement("p", { className: "lead text-white-75 mb-4" }, "Become an official member of DJD Club today and transform your passion into stage-worthy performance."), /* @__PURE__ */ React.createElement(Link, { to: "/sign", className: "btn btn-light btn-lg fw-bold px-5 rounded-pill shadow text-primary" }, "Register Now"))));
      }
      function About() {
        const stats = [
          { number: "500+", label: "Active Students", color: "text-primary" },
          { number: "20+", label: "Professional Trainers", color: "text-success" },
          { number: "50+", label: "Competitions Won", color: "text-danger" },
          { number: "10+", label: "Years Experience", color: "text-warning" }
        ];
        const trainers = [
          {
            name: "Rahul Kumar",
            role: "Hip-Hop & Urban Choreographer",
            img: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400&h=400"
          },
          {
            name: "Anjali Sharma",
            role: "Classical & Fusion Dance Master",
            img: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=400&h=400"
          },
          {
            name: "Vikram Singh",
            role: "Contemporary & Expressive Artist",
            img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400"
          }
        ];
        return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("section", { className: "bg-primary text-white text-center py-5" }, /* @__PURE__ */ React.createElement("div", { className: "container py-3" }, /* @__PURE__ */ React.createElement("h1", { className: "display-4 fw-bold" }, "About DJD Club"), /* @__PURE__ */ React.createElement("p", { className: "lead text-white-75 mb-0" }, "Inspiring dancers, building confidence, and creating unforgettable performances."))), /* @__PURE__ */ React.createElement("section", { className: "container py-5" }, /* @__PURE__ */ React.createElement("div", { className: "row align-items-center g-5" }, /* @__PURE__ */ React.createElement("div", { className: "col-md-6" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: "/dj.webp",
            className: "img-fluid rounded-4 shadow",
            alt: "DJD Club Studio",
            style: { width: "100%", maxHeight: "380px", objectFit: "cover" }
          }
        )), /* @__PURE__ */ React.createElement("div", { className: "col-md-6" }, /* @__PURE__ */ React.createElement("span", { className: "badge bg-primary px-3 py-2 rounded-pill mb-2" }, "Our Legacy"), /* @__PURE__ */ React.createElement("h2", { className: "fw-bold mb-3" }, "Who We Are"), /* @__PURE__ */ React.createElement("p", { className: "text-secondary fs-5" }, "DJD Club is a passionate dance academy dedicated to nurturing artistic movement for dancers of all age groups and experience levels."), /* @__PURE__ */ React.createElement("p", { className: "text-muted" }, "We offer structured training in Hip-Hop, Classical, Contemporary, Freestyle, and Fusion dance styles. Our instructors focus on technique, musicality, stage presence, and confidence."), /* @__PURE__ */ React.createElement(Link, { to: "/sign", className: "btn btn-primary px-4 py-2 rounded-pill fw-semibold shadow-sm" }, "Join Our Academy")))), /* @__PURE__ */ React.createElement("section", { className: "bg-white py-5 border-top border-bottom" }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "row text-center g-4" }, stats.map((item, idx) => /* @__PURE__ */ React.createElement("div", { className: "col-md-3 col-6", key: idx }, /* @__PURE__ */ React.createElement("h1", { className: `display-4 fw-bold ${item.color} mb-1` }, item.number), /* @__PURE__ */ React.createElement("p", { className: "fw-semibold text-muted mb-0" }, item.label)))))), /* @__PURE__ */ React.createElement("section", { className: "container py-5" }, /* @__PURE__ */ React.createElement("div", { className: "row g-4" }, /* @__PURE__ */ React.createElement("div", { className: "col-md-6" }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm h-100 border-0 p-4 rounded-4 bg-light" }, /* @__PURE__ */ React.createElement("div", { className: "card-body" }, /* @__PURE__ */ React.createElement("div", { className: "d-inline-flex bg-primary text-white p-3 rounded-3 mb-3" }, "\u{1F3AF}"), /* @__PURE__ */ React.createElement("h3", { className: "fw-bold" }, "Our Mission"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0 fs-5" }, "To inspire every student through dance by offering world-class training, instilling creative discipline, and fostering a supportive community.")))), /* @__PURE__ */ React.createElement("div", { className: "col-md-6" }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm h-100 border-0 p-4 rounded-4 bg-light" }, /* @__PURE__ */ React.createElement("div", { className: "card-body" }, /* @__PURE__ */ React.createElement("div", { className: "d-inline-flex bg-success text-white p-3 rounded-3 mb-3" }, "\u{1F680}"), /* @__PURE__ */ React.createElement("h3", { className: "fw-bold" }, "Our Vision"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0 fs-5" }, "To be recognized as a premier international dance institution empowering performers to express themselves on global stages.")))))), /* @__PURE__ */ React.createElement("section", { className: "bg-light py-5" }, /* @__PURE__ */ React.createElement("div", { className: "container" }, /* @__PURE__ */ React.createElement("div", { className: "text-center mb-5" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold" }, "Meet Our Master Trainers"), /* @__PURE__ */ React.createElement("p", { className: "text-muted" }, "Guided by industry leaders and experienced choreographers.")), /* @__PURE__ */ React.createElement("div", { className: "row g-4" }, trainers.map((t, idx) => /* @__PURE__ */ React.createElement("div", { className: "col-md-4", key: idx }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm text-center border-0 rounded-4 overflow-hidden h-100" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: t.img,
            className: "card-img-top",
            alt: t.name,
            style: { height: "280px", objectFit: "cover" }
          }
        ), /* @__PURE__ */ React.createElement("div", { className: "card-body p-4 bg-white" }, /* @__PURE__ */ React.createElement("h5", { className: "fw-bold mb-1" }, t.name), /* @__PURE__ */ React.createElement("p", { className: "text-primary fw-medium mb-0" }, t.role)))))))));
      }
      function Login({ onLogin }) {
        const navigate = useNavigate();
        const [formData, setFormData] = useState({
          email: "",
          password: "",
          remember: false
        });
        const [errors, setErrors] = useState({});
        const [alert, setAlert] = useState(null);
        const [isLoading, setIsLoading] = useState(false);
        const validate = () => {
          const newErrors = {};
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!formData.email.trim()) {
            newErrors.email = "Email address is required.";
          } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = "Please enter a valid email address.";
          }
          if (!formData.password) {
            newErrors.password = "Password is required.";
          } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters.";
          }
          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
        };
        const handleChange = (e) => {
          const { id, value, type, checked } = e.target;
          setFormData((prev) => ({
            ...prev,
            [id]: type === "checkbox" ? checked : value
          }));
          if (errors[id]) {
            setErrors((prev) => ({ ...prev, [id]: null }));
          }
        };
        const handleSubmit = async (e) => {
          e.preventDefault();
          setAlert(null);
          if (!validate()) {
            setAlert({ type: "danger", message: "Please fix the errors in the form." });
            return;
          }
          setIsLoading(true);
          try {
            const response = await fetch("http://localhost:5000/api/auth/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: formData.email.trim(),
                password: formData.password
              })
            });
            const data = await response.json();
            if (response.ok && data.success) {
              setAlert({
                type: "success",
                message: `${data.message || "Login successful!"} Redirecting to DJD Club...`
              });
              if (data.user) {
                localStorage.setItem("djd_user", JSON.stringify(data.user));
                if (onLogin) onLogin(data.user);
              }
              setTimeout(() => {
                navigate("/");
              }, 1200);
            } else {
              setAlert({
                type: "danger",
                message: data.message || "Invalid credentials or login failed."
              });
            }
          } catch (err) {
            console.error("Login error:", err);
            setAlert({
              type: "danger",
              message: "Could not connect to backend server. Make sure MongoDB and backend service are active."
            });
          } finally {
            setIsLoading(false);
          }
        };
        return /* @__PURE__ */ React.createElement("div", { className: "container py-5" }, /* @__PURE__ */ React.createElement("div", { className: "row bg-white shadow-lg rounded-4 overflow-hidden my-3 border" }, /* @__PURE__ */ React.createElement("div", { className: "col-lg-6 p-4 p-md-5" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold mb-2" }, "Welcome Back!"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-4" }, "Login to continue your dance journey with DJD Club."), alert && /* @__PURE__ */ React.createElement("div", { className: `alert alert-${alert.type} alert-dismissible fade show mb-4`, role: "alert" }, /* @__PURE__ */ React.createElement("strong", null, alert.type === "success" ? "Success!" : "Error!"), " ", alert.message), /* @__PURE__ */ React.createElement("form", { onSubmit: handleSubmit, noValidate: true }, /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "email", className: "form-label fw-semibold" }, "Email Address"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "email",
            id: "email",
            className: `form-control form-control-lg ${errors.email ? "is-invalid" : formData.email ? "is-valid" : ""}`,
            placeholder: "name@example.com",
            value: formData.email,
            onChange: handleChange
          }
        ), errors.email && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback" }, errors.email)), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "password", className: "form-label fw-semibold" }, "Password"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "password",
            id: "password",
            className: `form-control form-control-lg ${errors.password ? "is-invalid" : formData.password ? "is-valid" : ""}`,
            placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
            value: formData.password,
            onChange: handleChange
          }
        ), errors.password && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback" }, errors.password)), /* @__PURE__ */ React.createElement("div", { className: "d-flex justify-content-between align-items-center mb-4" }, /* @__PURE__ */ React.createElement("div", { className: "form-check" }, /* @__PURE__ */ React.createElement(
          "input",
          {
            className: "form-check-input",
            type: "checkbox",
            id: "remember",
            checked: formData.remember,
            onChange: handleChange
          }
        ), /* @__PURE__ */ React.createElement("label", { className: "form-check-label text-muted small", htmlFor: "remember" }, "Remember Me")), /* @__PURE__ */ React.createElement("a", { href: "#forgot", onClick: (e) => e.preventDefault(), className: "text-decoration-none small text-primary" }, "Forgot Password?")), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-primary btn-lg w-100 fw-semibold rounded-3", disabled: isLoading }, isLoading ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "spinner-border spinner-border-sm me-2", role: "status" }), "Logging in...") : "Login"), /* @__PURE__ */ React.createElement("div", { className: "text-center mt-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0" }, "Don't have an account?", " ", /* @__PURE__ */ React.createElement(Link, { to: "/sign", className: "fw-bold text-primary text-decoration-none" }, "Sign Up"))))), /* @__PURE__ */ React.createElement("div", { className: "col-lg-6 bg-primary text-white d-none d-lg-flex flex-column justify-content-center align-items-center p-5 text-center" }, /* @__PURE__ */ React.createElement(
          "img",
          {
            src: "/sty2.webp",
            className: "img-fluid rounded-circle shadow-lg mb-4 border border-4 border-white",
            style: { width: "200px", height: "200px", objectFit: "cover" },
            alt: "Dance Club"
          }
        ), /* @__PURE__ */ React.createElement("h2", { className: "fw-bold" }, "DJD Dance Academy"), /* @__PURE__ */ React.createElement("p", { className: "text-white-75 mt-3 max-width-350" }, "Express yourself through motion. Join our professional sessions and perform on big stages!"))));
      }
      function SignUp() {
        const navigate = useNavigate();
        const [formData, setFormData] = useState({
          name: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
          terms: false
        });
        const [errors, setErrors] = useState({});
        const [alert, setAlert] = useState(null);
        const [isLoading, setIsLoading] = useState(false);
        const validate = () => {
          const newErrors = {};
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!formData.name.trim()) {
            newErrors.name = "Full name is required.";
          }
          if (!formData.email.trim()) {
            newErrors.email = "Email address is required.";
          } else if (!emailRegex.test(formData.email.trim())) {
            newErrors.email = "Please enter a valid email address.";
          }
          if (!formData.password) {
            newErrors.password = "Password is required.";
          } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters.";
          }
          if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password.";
          } else if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = "Passwords do not match.";
          }
          if (!formData.terms) {
            newErrors.terms = "You must agree to the Terms & Conditions.";
          }
          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
        };
        const handleChange = (e) => {
          const { id, value, type, checked } = e.target;
          setFormData((prev) => ({
            ...prev,
            [id]: type === "checkbox" ? checked : value
          }));
          if (errors[id]) {
            setErrors((prev) => ({ ...prev, [id]: null }));
          }
        };
        const handleSubmit = async (e) => {
          e.preventDefault();
          setAlert(null);
          if (!validate()) {
            setAlert({ type: "danger", message: "Please correct all highlighted errors." });
            return;
          }
          setIsLoading(true);
          try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                password: formData.password
              })
            });
            const data = await response.json();
            if (response.ok && data.success) {
              setAlert({
                type: "success",
                message: "Account created successfully! Redirecting to login page..."
              });
              setTimeout(() => {
                navigate("/login");
              }, 1500);
            } else {
              setAlert({
                type: "danger",
                message: data.message || "Registration failed. Please try again."
              });
            }
          } catch (err) {
            console.error("Sign Up error:", err);
            setAlert({
              type: "danger",
              message: "Could not connect to backend server. Make sure server is running."
            });
          } finally {
            setIsLoading(false);
          }
        };
        return /* @__PURE__ */ React.createElement("div", { className: "container py-5" }, /* @__PURE__ */ React.createElement("div", { className: "row shadow-lg rounded-4 overflow-hidden bg-white my-3 border" }, /* @__PURE__ */ React.createElement("div", { className: "col-lg-6 bg-primary text-white d-none d-lg-flex flex-column justify-content-center align-items-center p-5 text-center" }, /* @__PURE__ */ React.createElement("h2", { className: "fw-bold mb-3" }, "Join DJD Club"), /* @__PURE__ */ React.createElement("p", { className: "text-white-75 mb-4" }, "Become a member of DJD Club and start your dance journey with top instructors and exciting events."), /* @__PURE__ */ React.createElement(
          "img",
          {
            src: "/sty1.png",
            className: "img-fluid rounded-4 shadow-lg border border-2 border-white",
            style: { maxWidth: "280px", height: "220px", objectFit: "cover" },
            alt: "Dance"
          }
        )), /* @__PURE__ */ React.createElement("div", { className: "col-lg-6 p-4 p-md-5" }, /* @__PURE__ */ React.createElement("h3", { className: "fw-bold mb-2" }, "Create Account"), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-4" }, "Fill in your details below to register."), alert && /* @__PURE__ */ React.createElement("div", { className: `alert alert-${alert.type} alert-dismissible fade show mb-4`, role: "alert" }, /* @__PURE__ */ React.createElement("strong", null, alert.type === "success" ? "Success!" : "Error!"), " ", alert.message), /* @__PURE__ */ React.createElement("form", { onSubmit: handleSubmit, noValidate: true }, /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "name", className: "form-label fw-semibold" }, "Full Name"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "text",
            id: "name",
            className: `form-control ${errors.name ? "is-invalid" : formData.name ? "is-valid" : ""}`,
            placeholder: "John Doe",
            value: formData.name,
            onChange: handleChange
          }
        ), errors.name && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback" }, errors.name)), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "email", className: "form-label fw-semibold" }, "Email Address"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "email",
            id: "email",
            className: `form-control ${errors.email ? "is-invalid" : formData.email ? "is-valid" : ""}`,
            placeholder: "name@example.com",
            value: formData.email,
            onChange: handleChange
          }
        ), errors.email && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback" }, errors.email)), /* @__PURE__ */ React.createElement("div", { className: "mb-3" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "phone", className: "form-label fw-semibold" }, "Phone Number (Optional)"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "tel",
            id: "phone",
            className: "form-control",
            placeholder: "+1 234 567 8900",
            value: formData.phone,
            onChange: handleChange
          }
        )), /* @__PURE__ */ React.createElement("div", { className: "row g-2 mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "col-md-6" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "password", className: "form-label fw-semibold" }, "Password"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "password",
            id: "password",
            className: `form-control ${errors.password ? "is-invalid" : formData.password ? "is-valid" : ""}`,
            placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
            value: formData.password,
            onChange: handleChange
          }
        ), errors.password && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback" }, errors.password)), /* @__PURE__ */ React.createElement("div", { className: "col-md-6" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "confirmPassword", className: "form-label fw-semibold" }, "Confirm Password"), /* @__PURE__ */ React.createElement(
          "input",
          {
            type: "password",
            id: "confirmPassword",
            className: `form-control ${errors.confirmPassword ? "is-invalid" : formData.confirmPassword ? "is-valid" : ""}`,
            placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
            value: formData.confirmPassword,
            onChange: handleChange
          }
        ), errors.confirmPassword && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback" }, errors.confirmPassword))), /* @__PURE__ */ React.createElement("div", { className: "form-check mb-4" }, /* @__PURE__ */ React.createElement(
          "input",
          {
            className: `form-check-input ${errors.terms ? "is-invalid" : ""}`,
            type: "checkbox",
            id: "terms",
            checked: formData.terms,
            onChange: handleChange
          }
        ), /* @__PURE__ */ React.createElement("label", { className: "form-check-label text-muted small", htmlFor: "terms" }, "I agree to the", " ", /* @__PURE__ */ React.createElement(Link, { to: "/terms", className: "text-primary text-decoration-none" }, "Terms & Conditions")), errors.terms && /* @__PURE__ */ React.createElement("div", { className: "invalid-feedback d-block" }, errors.terms)), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn btn-success btn-lg w-100 fw-semibold rounded-3", disabled: isLoading }, isLoading ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "spinner-border spinner-border-sm me-2", role: "status" }), "Creating Account...") : "Create Account"), /* @__PURE__ */ React.createElement("div", { className: "text-center mt-4" }, /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0" }, "Already have an account?", " ", /* @__PURE__ */ React.createElement(Link, { to: "/login", className: "fw-bold text-primary text-decoration-none" }, "Login")))))));
      }
      function Terms() {
        const termsList = [
          {
            icon: "\u{1F464}",
            title: "Membership",
            badge: "Requirement",
            badgeBg: "bg-primary",
            text: "Members must provide authentic personal information during registration. Accounts and memberships are non-transferable."
          },
          {
            icon: "\u{1F4C5}",
            title: "Attendance & Punctuality",
            badge: "Guidelines",
            badgeBg: "bg-success",
            text: "Students are encouraged to attend classes regularly and arrive 10 minutes prior to session time out of respect for instructors and fellow dancers."
          },
          {
            icon: "\u{1F4B3}",
            title: "Payments & Subscriptions",
            badge: "Billing Policy",
            badgeBg: "bg-warning text-dark",
            text: "Session fees must be cleared prior to participating in classes. All fee payments are non-refundable unless officially approved by club management."
          },
          {
            icon: "\u{1F6E1}\uFE0F",
            title: "Club Rules & Safety",
            badge: "Code of Conduct",
            badgeBg: "bg-danger",
            text: "Members must maintain studio discipline, follow safety protocols, and maintain a respectful, inspiring learning environment for everyone."
          }
        ];
        return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("section", { className: "bg-primary text-white text-center py-5" }, /* @__PURE__ */ React.createElement("div", { className: "container py-3" }, /* @__PURE__ */ React.createElement("h1", { className: "display-4 fw-bold" }, "Terms & Conditions"), /* @__PURE__ */ React.createElement("p", { className: "lead text-white-75 mb-0" }, "Please read these terms carefully before joining DJD Club."))), /* @__PURE__ */ React.createElement("div", { className: "container my-5" }, /* @__PURE__ */ React.createElement("div", { className: "row g-4" }, termsList.map((item, idx) => /* @__PURE__ */ React.createElement("div", { className: "col-md-6", key: idx }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm border-0 h-100 p-4 rounded-4 bg-white" }, /* @__PURE__ */ React.createElement("div", { className: "card-body" }, /* @__PURE__ */ React.createElement("div", { className: "d-flex align-items-center justify-content-between mb-3" }, /* @__PURE__ */ React.createElement("span", { className: "fs-1" }, item.icon), /* @__PURE__ */ React.createElement("span", { className: `badge ${item.badgeBg} px-3 py-2 rounded-pill fw-medium` }, item.badge)), /* @__PURE__ */ React.createElement("h4", { className: "fw-bold mb-2" }, item.title), /* @__PURE__ */ React.createElement("p", { className: "text-muted mb-0" }, item.text)))))), /* @__PURE__ */ React.createElement("div", { className: "alert alert-info border-0 shadow-sm mt-5 p-4 rounded-4" }, /* @__PURE__ */ React.createElement("h5", { className: "fw-bold mb-2" }, "\u{1F4CB} Acceptance of Terms"), /* @__PURE__ */ React.createElement("p", { className: "mb-0 text-secondary" }, "By accessing or using DJD Club services, you agree to comply with all club policies, studio safety guidelines, and any future amendments to these Terms & Conditions.")), /* @__PURE__ */ React.createElement("div", { className: "text-center mt-4" }, /* @__PURE__ */ React.createElement(Link, { to: "/", className: "btn btn-primary btn-lg rounded-pill px-5 fw-semibold shadow-sm" }, "Back to Home"))));
      }
      function Privacy() {
        const sections = [
          {
            title: "1. Information We Collect",
            text: "DJD Club collects your name, email address, phone number, and account details when you register for classes, subscribe to updates, or submit inquiries."
          },
          {
            title: "2. How We Use Your Information",
            text: "Collected data is used strictly to manage student accounts, process memberships, send class schedule notifications, improve studio services, and provide customer support."
          },
          {
            title: "3. Data Security & Protection",
            text: "We employ industry-standard encryption and security protocols to safeguard your personal details against unauthorized access, alteration, or disclosure."
          },
          {
            title: "4. Cookies & Web Analytics",
            text: "Our platform may utilize essential cookies to enhance your browsing experience, remember session preferences, and measure aggregate site interaction."
          },
          {
            title: "5. Third-Party Sharing",
            text: "We respect your privacy and never sell or rent your personal information to third-party advertisers. Disclosure only occurs where mandated by applicable law."
          },
          {
            title: "6. Contact Administration",
            text: "If you have any privacy questions or wish to request data updates, please contact the DJD Club administration team."
          }
        ];
        return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("section", { className: "bg-dark text-white text-center py-5" }, /* @__PURE__ */ React.createElement("div", { className: "container py-3" }, /* @__PURE__ */ React.createElement("h1", { className: "display-4 fw-bold" }, "Privacy Policy"), /* @__PURE__ */ React.createElement("p", { className: "lead text-white-50 mb-0" }, "How DJD Club protects and handles your personal information."))), /* @__PURE__ */ React.createElement("div", { className: "container my-5" }, /* @__PURE__ */ React.createElement("div", { className: "card shadow-sm border-0 p-4 p-md-5 mx-auto rounded-4 bg-white", style: { maxWidth: "840px" } }, /* @__PURE__ */ React.createElement("div", { className: "vstack gap-4" }, sections.map((sec, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, className: "border-bottom pb-4 last-no-border" }, /* @__PURE__ */ React.createElement("h4", { className: "fw-bold text-primary mb-2" }, sec.title), /* @__PURE__ */ React.createElement("p", { className: "text-secondary mb-0 lead-sm" }, sec.text)))), /* @__PURE__ */ React.createElement("div", { className: "text-center mt-4 pt-3" }, /* @__PURE__ */ React.createElement(Link, { to: "/", className: "btn btn-primary btn-lg rounded-pill px-5 fw-semibold shadow-sm" }, "Back to Home")))));
      }
      function App() {
        const [user, setUser] = useState(() => {
          try {
            const savedUser = localStorage.getItem("djd_user");
            return savedUser ? JSON.parse(savedUser) : null;
          } catch (e) {
            return null;
          }
        });
        const handleLogin = (userData) => {
          setUser(userData);
        };
        const handleLogout = () => {
          localStorage.removeItem("djd_user");
          setUser(null);
        };
        return /* @__PURE__ */ React.createElement("div", { className: "d-flex flex-column min-vh-100 bg-light" }, /* @__PURE__ */ React.createElement(ScrollToTop, null), /* @__PURE__ */ React.createElement(Navbar, { user, onLogout: handleLogout }), /* @__PURE__ */ React.createElement("main", { className: "flex-grow-1" }, /* @__PURE__ */ React.createElement(Routes, null, /* @__PURE__ */ React.createElement(Route, { path: "/", element: /* @__PURE__ */ React.createElement(Home, null) }), /* @__PURE__ */ React.createElement(Route, { path: "/about", element: /* @__PURE__ */ React.createElement(About, null) }), /* @__PURE__ */ React.createElement(Route, { path: "/login", element: /* @__PURE__ */ React.createElement(Login, { onLogin: handleLogin }) }), /* @__PURE__ */ React.createElement(Route, { path: "/sign", element: /* @__PURE__ */ React.createElement(SignUp, null) }), /* @__PURE__ */ React.createElement(Route, { path: "/terms", element: /* @__PURE__ */ React.createElement(Terms, null) }), /* @__PURE__ */ React.createElement(Route, { path: "/privacy", element: /* @__PURE__ */ React.createElement(Privacy, null) }), /* @__PURE__ */ React.createElement(Route, { path: "*", element: /* @__PURE__ */ React.createElement(Home, null) }))), /* @__PURE__ */ React.createElement(Footer, null));
      }
      var rootElement = document.getElementById("root");
      if (rootElement) {
        const root = ReactDOM.createRoot(rootElement);
        root.render(
          /* @__PURE__ */ React.createElement(BrowserRouter, null, /* @__PURE__ */ React.createElement(App, null))
        );
      }
    }
  });
  require_App();
})();
