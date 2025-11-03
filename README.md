# Restaurant Review Platform (React + Node + Firebase)

This is a starter project for a **Restaurant Review Platform** (choose *Restaurant* option).
It includes:
- Frontend: React (CRA-style), Bootstrap for styling.
- Backend: Node.js + Express.
- Database: Firebase Firestore (via Firebase Admin on backend).
- External API: Placeholder for Yelp/Foursquare — instructions included to add your API key.

Minimum pages included:
1. Home
2. Browse Restaurants
3. Restaurant Details (see/add reviews)
4. Create Review
5. My Reviews (update/delete)
6. About

## What I included in this zip
- `frontend/` — React app (simplified)
- `backend/` — Express server with Firestore integration (requires service account)
- `firebase/` — placeholder for Firebase hosting config & instructions

## Important setup steps (local)
1. Install Firebase CLI (as requested):
   ```bash
   npx firebase@latest login
   ```
   or to install globally:
   ```bash
   npm install -g firebase-tools
   ```

2. In the project root, install dependencies for backend and frontend:
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

3. Firebase:
   - Create a Firebase project at https://console.firebase.google.com/
   - Generate a service account JSON (Project settings → Service accounts → Generate new private key)
   - Save it as `backend/serviceAccountKey.json` (DO NOT commit to public repos)
   - In `frontend/src/firebaseConfig.js` fill your Firebase web config (apiKey, authDomain, projectId, etc.)

4. Run locally:
   - Start backend: `cd backend && node server.js`
   - Start frontend: `cd frontend && npm start`

5. Deployment (Firebase Hosting + Functions optional)
   - Initialize firebase in this project directory: `npx firebase@latest init`
   - Follow prompts to set up hosting and functions if desired.

## Notes
- External restaurant API: the frontend has a placeholder service that calls backend `/api/search` which can be wired to Yelp/Foursquare with your API key.
- The backend expects Firestore credentials. See `backend/server.js` and README there.

Enjoy — you can now open the frontend, browse restaurants (mock search), add reviews stored in Firestore, edit/delete your reviews.

