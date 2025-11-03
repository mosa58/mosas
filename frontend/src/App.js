import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Browse from './pages/Browse';
import Details from './pages/Details';
import CreateReview from './pages/CreateReview';
import About from './pages/About';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [route, setRoute] = useState('home');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const nav = (r, item) => {
    setLoading(true);
    setTimeout(() => {
      setSelected(item || null);
      setRoute(r);
      setLoading(false);
      window.scrollTo(0, 0);
    }, 300);
  };

  useEffect(() => {
    document.title =
      route === 'home'
        ? 'Restaurant Reviews'
        : `Restaurant Reviews | ${route.charAt(0).toUpperCase() + route.slice(1)}`;
  }, [route]);

  const renderPage = () => {
    if (loading)
      return (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      );

    switch (route) {
      case 'home':
        return <Home onFind={(r) => nav('details', r)} />;
      case 'browse':
        return <Browse onSelect={(r) => nav('details', r)} />;
      case 'details':
        return <Details restaurant={selected} />;
      case 'create':
        return <CreateReview />;
      case 'about':
        return <About />;
      default:
        return <Home onFind={(r) => nav('details', r)} />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <span
            className="navbar-brand"
            style={{ cursor: 'pointer' }}
            onClick={() => nav('home')}
          >
            🍽️ Restaurant Reviews
          </span>
          <div className="collapse navbar-collapse show">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {['home', 'browse', 'create', 'about'].map((r) => (
                <li className="nav-item" key={r}>
                  <button
                    className={`btn nav-link ${
                      route === r ? 'active text-warning' : 'text-white'
                    }`}
                    onClick={() => nav(r)}
                  >
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container flex-grow-1 mb-5">{renderPage()}</div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <p className="mb-0">
          © {new Date().getFullYear()} By Mosa Phoolo ❤️ 
        </p>
      </footer>
    </div>
  );
}

export default App;
