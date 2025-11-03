// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const admin = require('firebase-admin');
const fetch = require('node-fetch'); // used for real API calls if added

const app = express();
app.use(cors());
app.use(bodyParser.json());

let db = null;

// 🔥 Initialize Firebase Admin if you have credentials
try {
  const serviceAccount = require('./serviceAccountKey.json');
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
  db = admin.firestore();
  console.log('✅ Firebase Admin initialized.');
} catch (e) {
  console.warn(
    '⚠️ Firebase Admin not initialized. Running in MOCK MODE (no Firestore).'
  );
}

// 🧭 Health Check
app.get('/', (req, res) => {
  res.send('🍽️ Restaurant Reviews Backend is running!');
});

// 🔍 Search Endpoint (Mock or External API)
app.get('/api/search', async (req, res) => {
  const q = req.query.q || 'pizza';
  console.log('Searching for:', q);

  // mock data for now
  const results = [
    { id: 'r1', name: 'Bella Pizza', cuisine: 'Italian', rating: 4.5, image: '/img/pizza.jpg' },
    { id: 'r2', name: 'Sushi House', cuisine: 'Japanese', rating: 4.2, image: '/img/sushi.jpg' },
    { id: 'r3', name: 'Spice Corner', cuisine: 'Indian', rating: 4.0, image: '/img/curry.jpg' },
    { id: 'r4', name: 'Burger Haven', cuisine: 'American', rating: 4.6, image: '/img/burger.jpg' },
    { id: 'r5', name: 'Taco Fiesta', cuisine: 'Mexican', rating: 4.3, image: '/img/taco.jpg' },
  ];
  res.json({ results });
});

// 📝 Create Review
app.post('/api/reviews', async (req, res) => {
  const { restaurantId, restaurantName, user, rating, text } = req.body;
  const review = {
    restaurantId,
    restaurantName,
    user,
    rating,
    text,
    createdAt: new Date().toISOString(),
  };

  if (!db) {
    console.log('Mock save:', review);
    return res.json({ id: 'mock-' + Date.now(), data: review });
  }

  const doc = await db.collection('reviews').add({
    ...review,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  const snapshot = await doc.get();
  res.json({ id: doc.id, data: snapshot.data() });
});

// 🍴 Get Reviews by Restaurant
app.get('/api/reviews/restaurant/:id', async (req, res) => {
  const id = req.params.id;
  if (!db)
    return res.json([
      { id: 'm1', user: 'Guest', rating: 5, text: 'Delicious food!', restaurantId: id },
    ]);

  const snap = await db
    .collection('reviews')
    .where('restaurantId', '==', id)
    .orderBy('createdAt', 'desc')
    .get();
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  res.json(items);
});

// 👤 Get Reviews by User
app.get('/api/reviews/user/:user', async (req, res) => {
  const user = req.params.user;
  if (!db)
    return res.json([
      { id: 'm2', restaurantName: 'Bella Pizza', rating: 4, text: 'Nice ambience', user },
    ]);

  const snap = await db
    .collection('reviews')
    .where('user', '==', user)
    .orderBy('createdAt', 'desc')
    .get();
  const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  res.json(items);
});

// ✏️ Update Review
app.put('/api/reviews/:id', async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  if (!db) return res.json({ success: true, mock: true, updated: data });

  await db.collection('reviews').doc(id).update(data);
  res.json({ success: true });
});

// ❌ Delete Review
app.delete('/api/reviews/:id', async (req, res) => {
  const id = req.params.id;
  if (!db) return res.json({ success: true, mock: true });
  await db.collection('reviews').doc(id).delete();
  res.json({ success: true });
});

// 🚀 Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`✅ Backend server running at http://localhost:${PORT}`)
);
