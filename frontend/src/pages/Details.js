import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Details({ restaurant }) {
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Review form state
  const [user, setUser] = useState('Anonymous');
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Show initial reviews from Browse (if any)
  useEffect(() => {
    if (!restaurant) return;

    // If restaurant already has reviews from Browse component, show them first
    if (restaurant.reviews) {
      setReviews(restaurant.reviews);
      const avg =
        restaurant.reviews.reduce((sum, it) => sum + (Number(it.rating) || 0), 0) /
        restaurant.reviews.length;
      setAvgRating(avg.toFixed(1));
    } else {
      setReviews([]);
      setAvgRating(null);
    }

    fetchReviews(); // then fetch from backend
  }, [restaurant]);

  // Fetch latest reviews from backend
  const fetchReviews = async () => {
    if (!restaurant) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(
        `http://localhost:4000/api/reviews/restaurant/${restaurant.id}`
      );
      const data = res.data || [];
      setReviews(data.length ? data : reviews); // fallback to featured reviews if backend empty
      if (data.length > 0) {
        const avg =
          data.reduce((sum, it) => sum + (Number(it.rating) || 0), 0) /
          data.length;
        setAvgRating(avg.toFixed(1));
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load reviews. Showing available data.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (ts) => {
    if (!ts) return '';
    try {
      const d = new Date(ts.seconds * 1000 || ts);
      return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
    } catch {
      return '';
    }
  };

  const renderStars = (rating, clickable = false, onClick) => {
    return [...Array(5)].map((_, i) => {
      const val = i + 1;
      return (
        <span
          key={val}
          style={{
            cursor: clickable ? 'pointer' : 'default',
            color: val <= rating ? '#ffc107' : '#ccc',
            fontSize: '1.2rem',
          }}
          onClick={clickable ? () => onClick(val) : undefined}
        >
          ★
        </span>
      );
    });
  };

  const handleSubmit = async () => {
    if (!rating || !text.trim()) {
      setSubmitMessage('⚠️ Please select a rating and write a review.');
      return;
    }

    setSubmitLoading(true);
    setSubmitMessage('');
    try {
      await axios.post('http://localhost:4000/api/reviews', {
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        user: user || 'Anonymous',
        rating,
        text,
      });
      setSubmitMessage('✅ Review submitted successfully!');
      setUser('Anonymous');
      setRating(0);
      setText('');
      fetchReviews(); // refresh reviews
    } catch (err) {
      console.error(err);
      setSubmitMessage('❌ Failed to submit review. Try again later.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (!restaurant)
    return (
      <div className="alert alert-secondary">
        <h4>Select a restaurant to view details.</h4>
      </div>
    );

  return (
    <div className="restaurant-details">
      <h2 className="mb-3">{restaurant.name}</h2>

      {/* Show image if available */}
      {restaurant.image && (
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="img-fluid mb-3 rounded"
          style={{ maxHeight: '300px', objectFit: 'cover', width: '100%' }}
        />
      )}

      {restaurant.address && <p className="text-muted mb-1">📍 {restaurant.address}</p>}
      {restaurant.description || restaurant.desc ? (
        <p className="mb-3">{restaurant.description || restaurant.desc}</p>
      ) : null}

      {avgRating && (
        <div className="mb-3">
          <span className="badge bg-warning text-dark fs-6">
            ⭐ Average Rating: {avgRating}/5
          </span>
        </div>
      )}

      <h4 className="mt-4">Reviews</h4>

      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Loading reviews...</p>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && reviews.length === 0 && (
        <p className="text-muted">No reviews yet. Be the first to review!</p>
      )}

      {!loading &&
        reviews.map((rv, idx) => (
          <div key={idx} className="card mb-3 shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <strong>{rv.user || 'Anonymous'}</strong>
                <span className="text-warning">{renderStars(rv.rating)}</span>
              </div>
              <small className="text-muted">{formatDate(rv.createdAt)}</small>
              <p className="mt-2 mb-0">{rv.text}</p>
            </div>
          </div>
        ))}

      {/* Add New Review */}
      <div className="card p-3 mt-4 shadow-sm">
        <h5>Add Your Review</h5>
        {submitMessage && (
          <div
            className={`alert ${
              submitMessage.includes('✅')
                ? 'alert-success'
                : submitMessage.includes('⚠️')
                ? 'alert-warning'
                : 'alert-danger'
            }`}
          >
            {submitMessage}
          </div>
        )}

        <div className="mb-2">
          <label className="form-label">Your Name</label>
          <input
            className="form-control"
            placeholder="Anonymous"
            value={user}
            onChange={(e) => setUser(e.target.value)}
          />
        </div>

        <div className="mb-2">
          <label className="form-label d-block">Rating</label>
          <div>{renderStars(rating, true, setRating)}</div>
        </div>

        <div className="mb-2">
          <label className="form-label">Review</label>
          <textarea
            className="form-control"
            rows="3"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>

        <button
          className="btn btn-success w-100"
          onClick={handleSubmit}
          disabled={submitLoading}
        >
          {submitLoading ? 'Submitting...' : 'Submit Review'}
        </button>
      </div>
    </div>
  );
}
