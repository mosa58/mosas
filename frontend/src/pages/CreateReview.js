import React, { useState } from 'react';
import axios from 'axios';

export default function CreateReview() {
  const [restaurantId, setRestaurantId] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [user, setUser] = useState('');
  const [rating, setRating] = useState(0);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // 🧩 Auto-detect backend URL (works both locally and when deployed)
  const API_BASE =
    window.location.hostname === 'localhost'
      ? 'http://localhost:4000'
      : 'https://your-deployed-backend-url.com';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!restaurantId.trim() || !restaurantName.trim() || !rating || !text.trim()) {
      setMessage('⚠️ Please fill in all fields and choose a rating.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await axios.post(`${API_BASE}/api/reviews`, {
        restaurantId,
        restaurantName,
        user: user.trim() || 'Anonymous',
        rating,
        text,
      });

      if (res.status === 200) {
        setMessage('✅ Review submitted successfully!');
        setRestaurantId('');
        setRestaurantName('');
        setUser('');
        setRating(0);
        setText('');
      } else {
        throw new Error('Submission failed');
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Failed to submit. Please ensure your backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = () =>
    [...Array(5)].map((_, i) => {
      const val = i + 1;
      return (
        <span
          key={val}
          onClick={() => setRating(val)}
          style={{
            cursor: 'pointer',
            color: val <= rating ? '#ffc107' : '#ccc',
            fontSize: '1.8rem',
            marginRight: '4px',
          }}
        >
          ★
        </span>
      );
    });

  return (
    <div className="container py-4">
      <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: '600px' }}>
        <h2 className="mb-3 text-center fw-bold">Create a Review</h2>

        {message && (
          <div
            className={`alert text-center ${
              message.includes('✅')
                ? 'alert-success'
                : message.includes('⚠️')
                ? 'alert-warning'
                : 'alert-danger'
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Restaurant ID</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., r1"
              value={restaurantId}
              onChange={(e) => setRestaurantId(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Restaurant Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Bella Pizza"
              value={restaurantName}
              onChange={(e) => setRestaurantName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Anonymous"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label d-block">Rating</label>
            <div>{renderStars()}</div>
          </div>

          <div className="mb-3">
            <label className="form-label">Your Review</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Share your experience..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      </div>

      <style>{`
        .btn-success {
          background-color: #28a745;
          border: none;
          transition: all 0.3s ease;
        }
        .btn-success:hover {
          background-color: #218838;
        }
      `}</style>
    </div>
  );
}
