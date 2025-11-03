# Backend

This Express backend exposes:
- GET /api/search?q=term  -- returns restaurant search results (mock or connect to Yelp)
- POST /api/reviews       -- create review (body: restaurantId, restaurantName, user, rating, text)
- GET /api/reviews/restaurant/:id
- GET /api/reviews/user/:user
- PUT /api/reviews/:id
- DELETE /api/reviews/:id

Setup:
1. `npm install`
2. Place your Firebase service account JSON at `backend/serviceAccountKey.json`.
3. `node server.js`
