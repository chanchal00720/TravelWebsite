import { useEffect, useState } from "react";
import {
  Search,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Plane,
  ShieldCheck,
  Headphones,
  Globe,
  Star,
  Clock,
  CheckCircle2,
  Mail,
  Phone,
  Map,
  ChevronDown,
  Sparkles,
  Heart,
  Compass
} from "lucide-react";
import {
  destinations,
  categories,
  testimonials,
  faqs
} from "./data/destinations";
import "./App.css";

const API_BASE = import.meta.env.VITE_API_URL || "";

function parseRoute(hash) {
  const clean = (hash || "#/").replace(/^#/, "") || "/";
  if (clean.startsWith("/destinations/")) {
    const id = clean.replace("/destinations/", "").split("?")[0];
    return { page: "detail", id };
  }
  if (clean.startsWith("/destinations")) return { page: "destinations" };
  if (clean.startsWith("/about")) return { page: "about" };
  if (clean.startsWith("/contact")) return { page: "contact" };
  return { page: "home" };
}

function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);
  const [bookingSent, setBookingSent] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [apiDestinations, setApiDestinations] = useState(destinations);

  useEffect(() => {
    fetch(`${API_BASE}/api/destinations`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setApiDestinations(data);
        }
      })
      .catch(() => {
        // Fallback to local destinations if backend is offline
      });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
      setMenuOpen(false);
      setBookingSent(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (path) => {
    window.location.hash = path;
  };

  const filteredDestinations = apiDestinations.filter((d) => {
    const matchesCategory = category === "All" || d.category === category;
    const matchesSearch = `${d.name} ${d.country} ${d.category}`
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeDestination =
    route.page === "detail"
      ? apiDestinations.find((d) => d.id === route.id) || apiDestinations[0]
      : null;

  const isActive = (page) =>
    route.page === page || (page === "destinations" && route.page === "detail");

  return (
    <div className="website">
      {/* Navbar */}
      <header className="navbar-wrapper">
        <nav className="navbar">
          <button
            className="logo logo-btn"
            onClick={() => navigate("/")}
            aria-label="WanderLust Home"
          >
            <Plane size={24} />
            <span>
              Wander<span className="logo-highlight">Lust</span>
            </span>
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            <button
              className={`nav-link ${isActive("home") ? "active" : ""}`}
              onClick={() => navigate("/")}
            >
              Home
            </button>
            <button
              className={`nav-link ${isActive("destinations") ? "active" : ""}`}
              onClick={() => navigate("/destinations")}
            >
              Destinations
            </button>
            <button
              className={`nav-link ${isActive("about") ? "active" : ""}`}
              onClick={() => navigate("/about")}
            >
              About Us
            </button>
            <button
              className={`nav-link ${isActive("contact") ? "active" : ""}`}
              onClick={() => navigate("/contact")}
            >
              Contact
            </button>
          </div>

          <button
            className="nav-button"
            onClick={() => navigate("/destinations")}
          >
            Explore Now <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      {/* Main Page Content */}
      <main key={`${route.page}-${route.id || ""}`} className="page-transition">
        {/* HOME PAGE */}
        {route.page === "home" && (
          <>
            <section className="hero">
              <div className="hero-overlay"></div>

              <div className="hero-content">
                <span className="hero-tag">
                  <Globe size={15} /> DISCOVER THE WORLD
                </span>

                <h1>
                  Explore the world,
                  <br />
                  <span>one journey at a time.</span>
                </h1>

                <p>
                  Discover extraordinary destinations and create unforgettable
                  memories with handcrafted journeys designed just for you.
                </p>

                <div className="hero-actions">
                  <button
                    className="hero-button"
                    onClick={() => navigate("/destinations")}
                  >
                    Start Exploring <ArrowRight size={18} />
                  </button>
                  <button
                    className="hero-button-outline"
                    onClick={() => navigate("/about")}
                  >
                    Our Story
                  </button>
                </div>
              </div>

              <div className="hero-bottom">
                <span>01 — 06 CURATED ESCAPES</span>
                <span>Scroll to explore</span>
              </div>
            </section>

            {/* Quick Search Bar */}
            <section className="search-section">
              <div className="search-heading">
                <span className="eyebrow">YOUR NEXT ADVENTURE</span>
                <h2>Where would you like to go?</h2>
              </div>

              <form
                className="search-box"
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate("/destinations");
                }}
              >
                <MapPin size={21} />
                <input
                  type="text"
                  placeholder="Search Bali, Swiss Alps, Kyoto..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" className="search-submit">
                  <Search size={18} />
                  <span>Search</span>
                </button>
              </form>
            </section>

            {/* Featured Destinations */}
            <section className="destinations-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">CURATED FOR YOU</span>
                  <h2>Popular Destinations</h2>
                  <p>Explore places that make every journey unforgettable.</p>
                </div>

                <button
                  className="view-all"
                  onClick={() => navigate("/destinations")}
                >
                  View all {destinations.length} <ArrowRight size={17} />
                </button>
              </div>

              <div className="destination-grid">
                {destinations.slice(0, 4).map((destination) => (
                  <article
                    className="destination-card clickable"
                    key={destination.id}
                    onClick={() => navigate(`/destinations/${destination.id}`)}
                  >
                    <div className="destination-image">
                      <img src={destination.image} alt={destination.name} />
                      <span className="category-pill">
                        {destination.category}
                      </span>
                      <span className="price-tag">From {destination.price}</span>
                    </div>

                    <div className="destination-info">
                      <div>
                        <div className="card-meta">
                          <span className="country">
                            <MapPin size={13} />
                            {destination.country}
                          </span>
                          <span className="rating">
                            <Star size={13} fill="currentColor" />
                            {destination.rating}
                          </span>
                        </div>
                        <h3>{destination.name}</h3>
                        <span className="duration">
                          <Clock size={13} /> {destination.duration}
                        </span>
                      </div>

                      <span className="card-arrow">
                        <ArrowRight size={18} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Highlights Strip */}
            <section className="stats-strip">
              <div className="stat-card">
                <span className="stat-number">50+</span>
                <span className="stat-label">Curated Destinations</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">12k+</span>
                <span className="stat-label">Happy Travelers</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">4.9</span>
                <span className="stat-label">Average Rating</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Personal Support</span>
              </div>
            </section>

            {/* About Preview */}
            <section className="about-section">
              <div className="about-image">
                <img
                  src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000"
                  alt="Beautiful mountain lake"
                />
              </div>

              <div className="about-content">
                <span className="eyebrow">WHY WANDERLUST</span>
                <h2>
                  Travel more.
                  <br />
                  Worry less.
                </h2>
                <p>
                  We believe travelling is more than visiting places. It is about
                  discovering new cultures, meeting people and collecting memories
                  that last forever.
                </p>

                <div className="features">
                  <div className="feature">
                    <div className="feature-icon">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <h4>Trusted Experiences</h4>
                      <p>Thoughtfully planned journeys with verified stays.</p>
                    </div>
                  </div>

                  <div className="feature">
                    <div className="feature-icon">
                      <Headphones size={22} />
                    </div>
                    <div>
                      <h4>Personal Support</h4>
                      <p>We&apos;re here throughout every step of your trip.</p>
                    </div>
                  </div>
                </div>

                <button
                  className="about-button"
                  onClick={() => navigate("/about")}
                >
                  Discover Our Story <ArrowRight size={17} />
                </button>
              </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section">
              <div className="section-center">
                <span className="eyebrow">TRAVELER STORIES</span>
                <h2>Loved by explorers worldwide</h2>
              </div>

              <div className="testimonial-grid">
                {testimonials.map((t) => (
                  <div className="testimonial-card" key={t.author}>
                    <div className="stars">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <p>&ldquo;{t.quote}&rdquo;</p>
                    <div className="testimonial-author">
                      <strong>{t.author}</strong>
                      <span>{t.trip}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Contact CTA */}
            <section className="contact-section">
              <span className="eyebrow">YOUR JOURNEY STARTS HERE</span>
              <h2>Ready to explore somewhere new?</h2>
              <p>Let&apos;s make your next adventure unforgettable.</p>
              <button
                className="hero-button"
                onClick={() => navigate("/contact")}
              >
                Plan My Trip <ArrowRight size={18} />
              </button>
            </section>
          </>
        )}

        {/* DESTINATIONS PAGE */}
        {route.page === "destinations" && (
          <>
            <section className="page-banner banner-destinations">
              <div className="hero-overlay"></div>
              <div className="page-banner-content">
                <span className="eyebrow light">EXPLORE THE COLLECTION</span>
                <h1>Our Destinations</h1>
                <p>
                  Handpicked escapes across islands, mountains, beaches, and
                  timeless cultural cities.
                </p>
              </div>
            </section>

            <section className="destinations-page-body">
              <div className="filter-toolbar">
                <div className="category-tabs">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      className={`category-tab ${
                        category === cat ? "active" : ""
                      }`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="search-box compact">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Filter destinations..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  {search && (
                    <button
                      className="clear-btn"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              <div className="destination-grid wide">
                {filteredDestinations.length > 0 ? (
                  filteredDestinations.map((destination) => (
                    <article
                      className="destination-card clickable"
                      key={destination.id}
                      onClick={() =>
                        navigate(`/destinations/${destination.id}`)
                      }
                    >
                      <div className="destination-image">
                        <img src={destination.image} alt={destination.name} />
                        <span className="category-pill">
                          {destination.category}
                        </span>
                        <span className="price-tag">
                          From {destination.price}
                        </span>
                      </div>

                      <div className="destination-info stack">
                        <div className="card-meta">
                          <span className="country">
                            <MapPin size={13} />
                            {destination.country}
                          </span>
                          <span className="rating">
                            <Star size={13} fill="currentColor" />
                            {destination.rating}
                          </span>
                        </div>
                        <h3>{destination.name}</h3>
                        <p className="card-tagline">{destination.tagline}</p>
                        <div className="card-footer">
                          <span className="duration">
                            <Clock size={14} /> {destination.duration}
                          </span>
                          <span className="card-link">
                            View Details <ArrowRight size={15} />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <Compass size={38} />
                    <h3>No destinations match your search</h3>
                    <p>Try resetting your filters to explore all escapes.</p>
                    <button
                      className="about-button"
                      onClick={() => {
                        setSearch("");
                        setCategory("All");
                      }}
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* DESTINATION DETAIL PAGE */}
        {route.page === "detail" && activeDestination && (
          <>
            <section
              className="detail-hero"
              style={{ backgroundImage: `url('${activeDestination.image}')` }}
            >
              <div className="hero-overlay dark"></div>
              <div className="detail-hero-content">
                <button
                  className="back-link"
                  onClick={() => navigate("/destinations")}
                >
                  <ArrowLeft size={16} /> Back to Destinations
                </button>
                <span className="category-pill inline">
                  {activeDestination.category}
                </span>
                <h1>{activeDestination.name}</h1>
                <p className="detail-subtitle">{activeDestination.tagline}</p>
                <div className="detail-meta-row">
                  <span>
                    <MapPin size={16} /> {activeDestination.country}
                  </span>
                  <span>
                    <Clock size={16} /> {activeDestination.duration}
                  </span>
                  <span>
                    <Star size={16} fill="currentColor" />{" "}
                    {activeDestination.rating} / 5.0
                  </span>
                </div>
              </div>
            </section>

            <section className="detail-body">
              <div className="detail-main">
                <div className="detail-block">
                  <span className="eyebrow">OVERVIEW</span>
                  <h2>About this journey</h2>
                  <p>{activeDestination.description}</p>
                </div>

                <div className="detail-block">
                  <span className="eyebrow">HIGHLIGHTS</span>
                  <h2>What makes it special</h2>
                  <ul className="highlights-list">
                    {activeDestination.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="detail-block">
                  <span className="eyebrow">DAY BY DAY</span>
                  <h2>Sample Itinerary</h2>
                  <div className="itinerary-list">
                    {activeDestination.itinerary.map((step) => (
                      <div className="itinerary-item" key={step.day}>
                        <div className="itinerary-day">{step.day}</div>
                        <div className="itinerary-info">
                          <h4>{step.title}</h4>
                          <p>{step.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="booking-sidebar">
                <div className="booking-card">
                  <span className="eyebrow">STARTING FROM</span>
                  <div className="booking-price">
                    {activeDestination.price} <span>/ person</span>
                  </div>
                  <p className="booking-note">
                    Includes boutique stays, guided tours &amp; 24/7 support.
                  </p>

                  {bookingSent ? (
                    <div className="success-box">
                      <CheckCircle2 size={32} />
                      <h4>Inquiry Received!</h4>
                      <p>
                        Our travel specialist will send your custom{" "}
                        {activeDestination.name} plan within 24 hours.
                      </p>
                      <button
                        className="about-button full"
                        onClick={() => navigate("/destinations")}
                      >
                        Browse More Trips
                      </button>
                    </div>
                  ) : (
                    <form
                      className="booking-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setFormError("");
                        setSubmitting(true);
                        const form = new FormData(e.currentTarget);
                        try {
                          const res = await fetch(`${API_BASE}/api/bookings`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              destinationId: activeDestination.id,
                              destinationName: activeDestination.name,
                              fullName: form.get("fullName"),
                              email: form.get("email"),
                              month: form.get("month"),
                              travelers: form.get("travelers")
                            })
                          });
                          if (!res.ok) throw new Error("Could not save booking.");
                          setBookingSent(true);
                        } catch {
                          setFormError("Backend unavailable. Please make sure the server is running.");
                        } finally {
                          setSubmitting(false);
                        }
                      }}
                    >
                      <label>
                        Full Name
                        <input
                          name="fullName"
                          type="text"
                          required
                          placeholder="Your name"
                        />
                      </label>
                      <label>
                        Email Address
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                        />
                      </label>
                      <label>
                        Preferred Month
                        <input name="month" type="month" required />
                      </label>
                      <label>
                        Travelers
                        <select name="travelers" defaultValue="2">
                          <option value="1">1 Traveler</option>
                          <option value="2">2 Travelers</option>
                          <option value="3">3 Travelers</option>
                          <option value="4+">4+ Travelers</option>
                        </select>
                      </label>
                      {formError && <p style={{ color: "#b91c1c", fontSize: "13px" }}>{formError}</p>}
                      <button type="submit" className="hero-button full" disabled={submitting}>
                        {submitting ? "Sending..." : "Request Custom Quote"} <ArrowRight size={17} />
                      </button>
                    </form>
                  )}
                </div>
              </aside>
            </section>
          </>
        )}

        {/* ABOUT PAGE */}
        {route.page === "about" && (
          <>
            <section className="page-banner banner-about">
              <div className="hero-overlay"></div>
              <div className="page-banner-content">
                <span className="eyebrow light">OUR STORY</span>
                <h1>Crafted for curious travelers</h1>
                <p>
                  We design unhurried, deeply memorable journeys that connect
                  you with the soul of every destination.
                </p>
              </div>
            </section>

            <section className="about-section">
              <div className="about-image tall">
                <img
                  src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1000"
                  alt="Scenic tropical shoreline"
                />
              </div>

              <div className="about-content">
                <span className="eyebrow">HOW WE STARTED</span>
                <h2>Travel should feel effortless and personal.</h2>
                <p>
                  Founded by a team of lifelong explorers, WanderLust began with
                  one simple belief: the best trips are never rushed. We partner
                  with local guides, family-run stays, and artisans so every
                  journey leaves a lasting story.
                </p>
                <p>
                  Whether you are dreaming of watching the sun rise over Bali,
                  gliding past Alpine peaks, or sailing across the Aegean, we
                  handle every detail so you can simply be present.
                </p>
                <button
                  className="hero-button"
                  onClick={() => navigate("/destinations")}
                >
                  Explore Destinations <ArrowRight size={17} />
                </button>
              </div>
            </section>

            <section className="values-section">
              <div className="section-center">
                <span className="eyebrow">OUR PROMISE</span>
                <h2>What guides every journey</h2>
              </div>

              <div className="values-grid">
                <div className="value-card">
                  <div className="feature-icon large">
                    <Sparkles size={24} />
                  </div>
                  <h3>Curated Quality</h3>
                  <p>
                    Every hotel, route, and local experience is personally
                    vetted for authenticity and comfort.
                  </p>
                </div>

                <div className="value-card">
                  <div className="feature-icon large">
                    <Heart size={24} />
                  </div>
                  <h3>Local Connection</h3>
                  <p>
                    We collaborate directly with local communities so your
                    journey supports the places you love.
                  </p>
                </div>

                <div className="value-card">
                  <div className="feature-icon large">
                    <ShieldCheck size={24} />
                  </div>
                  <h3>Peace of Mind</h3>
                  <p>
                    Flexible booking policies and round-the-clock support ensure
                    you travel with complete confidence.
                  </p>
                </div>
              </div>
            </section>

            <section className="contact-section">
              <span className="eyebrow">LET&apos;S PLAN TOGETHER</span>
              <h2>Have a dream destination in mind?</h2>
              <p>Tell us where you want to go and we&apos;ll craft the rest.</p>
              <button
                className="hero-button"
                onClick={() => navigate("/contact")}
              >
                Get in Touch <ArrowRight size={18} />
              </button>
            </section>
          </>
        )}

        {/* CONTACT PAGE */}
        {route.page === "contact" && (
          <>
            <section className="page-banner banner-contact">
              <div className="hero-overlay"></div>
              <div className="page-banner-content">
                <span className="eyebrow light">GET IN TOUCH</span>
                <h1>Let&apos;s plan your next escape</h1>
                <p>
                  Our travel specialists are ready to help design a personalized
                  itinerary just for you.
                </p>
              </div>
            </section>

            <section className="contact-page-body">
              <div className="contact-grid">
                <div className="contact-info-column">
                  <span className="eyebrow">REACH US</span>
                  <h2>We&apos;d love to hear from you</h2>
                  <p className="contact-lead">
                    Send us your travel dates, dream destinations, or any
                    questions. We typically reply within a few hours.
                  </p>

                  <div className="contact-cards">
                    <div className="contact-item">
                      <div className="feature-icon">
                        <Mail size={20} />
                      </div>
                      <div>
                        <h4>Email Us</h4>
                        <p>hello@wanderlust.com</p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <div className="feature-icon">
                        <Phone size={20} />
                      </div>
                      <div>
                        <h4>Call Us</h4>
                        <p>+1 (555) 234-5678</p>
                      </div>
                    </div>

                    <div className="contact-item">
                      <div className="feature-icon">
                        <Map size={20} />
                      </div>
                      <div>
                        <h4>Studio Office</h4>
                        <p>42 Harbor View Road, San Francisco, CA</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="contact-form-card">
                  {contactSent ? (
                    <div className="success-box">
                      <CheckCircle2 size={38} />
                      <h3>Message Sent!</h3>
                      <p>
                        Thank you for reaching out. One of our travel designers
                        will get back to you shortly.
                      </p>
                      <button
                        className="about-button"
                        onClick={() => setContactSent(false)}
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form
                      className="booking-form"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setFormError("");
                        setSubmitting(true);
                        const form = new FormData(e.currentTarget);
                        try {
                          const res = await fetch(`${API_BASE}/api/contact`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              firstName: form.get("firstName"),
                              lastName: form.get("lastName"),
                              email: form.get("email"),
                              destination: form.get("destination"),
                              message: form.get("message")
                            })
                          });
                          if (!res.ok) throw new Error("Could not send message.");
                          setContactSent(true);
                        } catch {
                          setFormError("Backend unavailable. Please make sure the server is running.");
                        } finally {
                          setSubmitting(false);
                        }
                      }}
                    >
                      <h3>Send a Message</h3>
                      <div className="form-row">
                        <label>
                          First Name
                          <input name="firstName" type="text" required placeholder="John" />
                        </label>
                        <label>
                          Last Name
                          <input name="lastName" type="text" required placeholder="Doe" />
                        </label>
                      </div>
                      <label>
                        Email Address
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="john@example.com"
                        />
                      </label>
                      <label>
                        Destination of Interest
                        <select name="destination" defaultValue="">
                          <option value="">Choose a destination...</option>
                          {apiDestinations.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}, {d.country}
                            </option>
                          ))}
                          <option value="Custom">Somewhere Else</option>
                        </select>
                      </label>
                      <label>
                        Message
                        <textarea
                          name="message"
                          rows="4"
                          required
                          placeholder="Tell us about your ideal trip..."
                        ></textarea>
                      </label>
                      {formError && <p style={{ color: "#b91c1c", fontSize: "13px" }}>{formError}</p>}
                      <button type="submit" className="hero-button full" disabled={submitting}>
                        {submitting ? "Sending..." : "Send Message"} <ArrowRight size={17} />
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* FAQ Accordion */}
              <div className="faq-section">
                <div className="section-center">
                  <span className="eyebrow">COMMON QUESTIONS</span>
                  <h2>Frequently Asked Questions</h2>
                </div>
                <div className="faq-list">
                  {faqs.map((faq, idx) => (
                    <div
                      className={`faq-item ${openFaq === idx ? "open" : ""}`}
                      key={faq.q}
                    >
                      <button
                        className="faq-question"
                        onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown size={19} />
                      </button>
                      {openFaq === idx && (
                        <div className="faq-answer">{faq.a}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <button className="logo logo-btn" onClick={() => navigate("/")}>
            <Plane size={22} />
            <span>
              Wander<span className="logo-highlight">Lust</span>
            </span>
          </button>

          <div className="footer-links">
            <button onClick={() => navigate("/")}>Home</button>
            <button onClick={() => navigate("/destinations")}>
              Destinations
            </button>
            <button onClick={() => navigate("/about")}>About Us</button>
            <button onClick={() => navigate("/contact")}>Contact</button>
          </div>

          <span className="footer-copy">
            © 2026 WanderLust. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
