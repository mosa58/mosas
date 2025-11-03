import React, { useState } from 'react';

export default function Home({ onFind }) {
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const featured = [
    {
      id: 'r2',
      name: 'Sushi House',
      cuisine: 'Japanese',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'r5',
      name: 'Green Leaf Café',
      cuisine: 'Vegan',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'r6',
      name: 'Burger Hub',
      cuisine: 'American',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'r10',
      name: 'Taco Fiesta',
      cuisine: 'Mexican',
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'r12',
      name: 'Coffee & Co',
      cuisine: 'Cafe',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    return (
      <>
        {'★'.repeat(fullStars)}
        {halfStar && '☆'}
        {'☆'.repeat(emptyStars)}
      </>
    );
  };

  const handleSearch = () => {
    if (!search.trim()) {
      setError('Please enter a restaurant name or cuisine.');
      return;
    }
    setError('');
    // Find exact match in featured (case insensitive)
    const match = featured.find(
      (r) =>
        r.name.toLowerCase() === search.toLowerCase() ||
        r.cuisine.toLowerCase() === search.toLowerCase()
    );
    if (match) {
      onFind(match);
    } else {
      onFind({ id: 'search', name: search });
    }
  };

  return (
    <div className="home container py-5">
      {/* Hero */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">Welcome to DineRate 🍽️</h1>
        <p className="lead text-muted">
          Discover top-rated restaurants, read genuine reviews, and share your dining experiences with the world.
        </p>
      </div>

      {/* Search */}
      <div className="card p-4 mb-5 shadow-sm border-0">
        <h5 className="mb-3">🔎 Quick Search</h5>
        <div className="input-group">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Search for restaurants or cuisines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary btn-lg" onClick={handleSearch}>
            Search
          </button>
        </div>
        {error && <div className="alert alert-danger mt-3">{error}</div>}
      </div>

      {/* Featured */}
      <h3 className="mb-4 fw-semibold">🌟 Featured Restaurants</h3>
      <div className="row">
        {featured.map((r) => (
          <div key={r.id} className="col-md-4 mb-4">
            <div className="card h-100 border-0 shadow-sm hover-zoom">
              <img
                src={r.image}
                alt={r.name}
                className="card-img-top rounded-top"
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold text-primary">{r.name}</h5>
                <p className="card-text text-muted mb-1">
                  Cuisine: <strong>{r.cuisine}</strong>
                </p>
                <p className="card-text mb-2">
                  Rating: <span style={{ color: '#ffc107' }}>{renderStars(r.rating)}</span> ({r.rating})
                </p>
                {r.rating >= 4.7 && (
                  <span className="badge bg-success mb-2 align-self-start">Top Rated</span>
                )}
                <button
                  className="btn btn-outline-primary mt-auto w-100"
                  onClick={() => onFind(r)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-5">
        <p className="lead mb-3">Have a favorite restaurant to recommend?</p>
        <button
          className="btn btn-success btn-lg px-4"
          onClick={() => onFind({ id: 'create', name: 'Create Review' })}
        >
          ✍️ Write a Review
        </button>
      </div>

      <style>{`
        .hover-zoom {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .hover-zoom:hover {
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }
        .rounded-top {
          border-top-left-radius: 1rem;
          border-top-right-radius: 1rem;
        }
      `}</style>
    </div>
  );
}
