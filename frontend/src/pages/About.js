import React from "react";

export default function About() {
  return (
    <div className="about container py-5">
      {/* Hero / Intro */}
      <div className="text-center mb-5">
        <h1 className="fw-bold mb-3">About FoodieFinder</h1>
        <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
          Your trusted companion for discovering and reviewing the best restaurants
          nearby. Explore cuisines, share reviews, and make every dining experience memorable.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="row mb-5 g-4">
        <div className="col-md-6">
          <div className="card shadow-sm h-100 hover-card border-0">
            <img
              src="https://images.unsplash.com/photo-1555992336-03a23c03c38e?auto=format&fit=crop&w=1000&q=80"
              alt="Mission"
              className="card-img-top rounded-top-4"
            />
            <div className="card-body">
              <h3 className="fw-bold mb-3">Our Mission</h3>
              <p>
                Connect food lovers with the best local restaurants and cafés. Share
                honest reviews, discover hidden gems, and help restaurants shine.
              </p>
              <p>
                Every rating, review, and photo makes dining more enjoyable for everyone.
                We are building a community where great food meets real feedback.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm h-100 hover-card border-0">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
              alt="Vision"
              className="card-img-top rounded-top-4"
            />
            <div className="card-body">
              <h3 className="fw-bold mb-3">Our Vision</h3>
              <p>
                Inspire better dining choices through shared experiences — one meal,
                one review, and one connection at a time. Making food discovery simple and fun.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-4">Meet Our Team</h2>
        <div className="row justify-content-center g-4">
          {/* Thato */}
          <div className="col-lg-3 col-md-4 col-sm-6">
            <div className="card border-0 shadow-sm h-100 hover-card">
              <img
                src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=600&q=80"
                alt="Thato"
                className="card-img-top rounded-top-4"
              />
              <div className="card-body text-center">
                <h5 className="card-title mb-1">Thato Mohlanka</h5>
                <p className="text-muted mb-0">Founder & Developer</p>
              </div>
            </div>
          </div>

          {/* Sasa */}
          <div className="col-lg-3 col-md-4 col-sm-6">
            <div className="card border-0 shadow-sm h-100 hover-card">
              <img
                src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=600&q=80"
                alt="Sasa"
                className="card-img-top rounded-top-4"
              />
              <div className="card-body text-center">
                <h5 className="card-title mb-1">Sasa N.</h5>
                <p className="text-muted mb-0">Content & UX Designer</p>
              </div>
            </div>
          </div>

          {/* Envy */}
          <div className="col-lg-3 col-md-4 col-sm-6">
            <div className="card border-0 shadow-sm h-100 hover-card">
              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80"
                alt="Envy"
                className="card-img-top rounded-top-4"
              />
              <div className="card-body text-center">
                <h5 className="card-title mb-1">Envy K.</h5>
                <p className="text-muted mb-0">Marketing & Research</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hover-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-card:hover {
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }
        .rounded-top-4 {
          border-top-left-radius: 1rem;
          border-top-right-radius: 1rem;
        }
        .about h1, .about h2, .about h3 {
          color: #2c3e50;
        }
        .about p {
          color: #555;
        }
        .card-body p {
          font-size: 0.95rem;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
