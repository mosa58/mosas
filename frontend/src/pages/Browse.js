import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Browse({ onSelect }) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cuisineFilter, setCuisineFilter] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [page, setPage] = useState(1);
  const [userRatings, setUserRatings] = useState({});
  const [userReviews, setUserReviews] = useState({});
  const [submitting, setSubmitting] = useState({});
  const [allReviews, setAllReviews] = useState([]);
  const pageSize = 6;

  // 🔥 Featured restaurants with all images
  const featured = [
    {
      id: "r1",
      name: "Ocean View Grill",
      cuisine: "Seafood",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
      desc: "Fresh seafood and stunning ocean views.",
    },
    {
      id: "r2",
      name: "Sushi House",
      cuisine: "Japanese",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
      desc: "Authentic sushi rolls made daily.",
    },
    {
      id: "r3",
      name: "Taco Fiesta",
      cuisine: "Mexican",
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
      desc: "Vibrant Mexican tacos and margaritas.",
    },
    {
      id: "r4",
      name: "Green Leaf Café",
      cuisine: "Vegan",
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80",
      desc: "Fresh plant-based meals and smoothies.",
    },
    {
      id: "r5",
      name: "Burger Hub",
      cuisine: "American",
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
      desc: "Classic American burgers and fries.",
    },
    {
      id: "r6",
      name: "Coffee & Co",
      cuisine: "Cafe",
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      desc: "Cozy café with artisanal coffee.",
    },
  ];

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return (
      <>
        {"★".repeat(full)}
        {half && "☆"}
        {"☆".repeat(empty)}
      </>
    );
  };

  const filterAndSort = (list) => {
    let filtered = list;
    if (cuisineFilter !== "All")
      filtered = filtered.filter((r) => r.cuisine === cuisineFilter);
    if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);
    else filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered.slice(0, page * pageSize);
  };

  // fetch backend reviews
  const fetchAllReviews = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/reviews");
      setAllReviews(res.data.reviews || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    setResults(featured);
    fetchAllReviews();
  }, []);

  const uniqueCuisines = ["All", ...new Set(featured.map((r) => r.cuisine))];

  // handle rating input
  const handleRate = (id, rating) => {
    setUserRatings((prev) => ({ ...prev, [id]: rating }));
  };

  // handle review text
  const handleReviewChange = (id, text) => {
    setUserReviews((prev) => ({ ...prev, [id]: text }));
  };

  // submit
  const handleSubmit = async (id) => {
    const rating = userRatings[id];
    const review = userReviews[id];

    if (!rating || !review?.trim()) {
      alert("Please select a rating and write a review first!");
      return;
    }

    setSubmitting((prev) => ({ ...prev, [id]: true }));
    try {
      await axios.post("http://localhost:4000/api/rate", {
        restaurantId: id,
        rating,
        review,
      });
      alert("✅ Review submitted successfully!");
      setUserReviews((prev) => ({ ...prev, [id]: "" }));
      fetchAllReviews();
    } catch (err) {
      alert("❌ Failed to submit. Please try again.");
    } finally {
      setSubmitting((prev) => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div className="browse container py-4">
      <h2 className="mb-4 text-center fw-bold">🍽️ Browse Restaurants</h2>

      <input
        className="form-control form-control-lg mb-3"
        placeholder="Search restaurants or cuisines..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {/* filters */}
      <div className="d-flex gap-2 flex-wrap mb-3 justify-content-center">
        {uniqueCuisines.map((c) => (
          <button
            key={c}
            className={`btn ${
              cuisineFilter === c ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setCuisineFilter(c)}
          >
            {c}
          </button>
        ))}
        <select
          className="form-select w-auto"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="rating">Sort by Rating</option>
          <option value="name">Sort by Name</option>
        </select>
      </div>

      <div className="row">
        {filterAndSort(results).map((r) => (
          <div key={r.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm hover-zoom">
              <img
                src={r.image}
                alt={r.name}
                className="card-img-top"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{r.name}</h5>
                <p className="text-muted mb-1">{r.cuisine}</p>
                <p className="mb-2">{r.desc}</p>
                <p className="mb-2">
                  Rating:{" "}
                  <span style={{ color: "#ffc107" }}>{renderStars(r.rating)}</span>{" "}
                  ({r.rating})
                </p>

                {/* user rating */}
                <div className="mt-2">
                  <h6>Your Rating:</h6>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <span
                      key={num}
                      onClick={() => handleRate(r.id, num)}
                      style={{
                        cursor: "pointer",
                        color:
                          userRatings[r.id] && userRatings[r.id] >= num
                            ? "#ffc107"
                            : "#ccc",
                        fontSize: "1.5rem",
                        marginRight: "4px",
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>

                <textarea
                  className="form-control mt-2"
                  rows="2"
                  placeholder="Write your review..."
                  value={userReviews[r.id] || ""}
                  onChange={(e) => handleReviewChange(r.id, e.target.value)}
                ></textarea>

                <button
                  className="btn btn-success mt-2"
                  disabled={submitting[r.id]}
                  onClick={() => handleSubmit(r.id)}
                >
                  {submitting[r.id] ? "Submitting..." : "Submit Review"}
                </button>

                {/* show reviews */}
                <div className="mt-3">
                  <h6>Recent Reviews:</h6>
                  {allReviews
                    .filter((rev) => rev.restaurantId === r.id)
                    .slice(-3)
                    .map((rev, i) => (
                      <div
                        key={i}
                        className="border rounded p-2 mb-1 bg-light small"
                      >
                        ⭐ {rev.rating}/5 – {rev.review}
                        <div className="text-muted" style={{ fontSize: "0.8em" }}>
                          {rev.date}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .hover-zoom {
          transition: transform 0.3s ease-in-out;
        }
        .hover-zoom:hover {
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
}
