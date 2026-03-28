# Deploy (GitHub + live link for resume)

Stack: **MongoDB Atlas** (DB) + **Render / Railway** (Express API) + **Vercel / Netlify** (React).

## 1. MongoDB Atlas

- Create a cluster, user, and allow your IP (or `0.0.0.0/0` for demos).
- Copy the connection string and use DB name `fashion-cube` in the path.

## 2. Push code to GitHub

- New repo, then push this folder (`fashion-cube-master` contents as repo root).
- Do **not** commit `.env` files (they are gitignored).

## 3. Deploy the API (example: Render)

- New **Web Service**, connect the GitHub repo.
- **Root directory:** `server/ecommerce`
- **Build:** `npm install`
- **Start:** `npm start`
- **Environment variables:**
  - `MONGODB_URI` = your Atlas URI (with password).
  - `JWT_SECRET` = long random string.
- Note the public URL, e.g. `https://your-api.onrender.com` (no trailing slash).

## 4. Seed the database (once)

From your PC (with Node), Atlas URI in env or inline:

```bash
cd server/ecommerce
set MONGODB_URI=your-atlas-uri-here
node seed/index.js
```

(Use `export MONGODB_URI=...` on Mac/Linux.)

## 5. Deploy the React app (example: Vercel)

- Import the same GitHub repo, **root directory** = project root (where `package.json` with `react-scripts` is).
- **Build:** `npm run build`
- **Output:** `build`
- **Environment variable:**
  - `REACT_APP_API_URL` = `https://your-api.onrender.com` (same as step 3).

## 6. Resume links

- **Live:** your Vercel/Netlify URL.
- **GitHub:** repo URL.

---

**GitHub Pages only:** set `homepage` in `package.json` to `https://<user>.github.io/<repo>/`, run `npm run build`, then deploy the `build` folder; SPA routing may need extra setup (or use HashRouter).
