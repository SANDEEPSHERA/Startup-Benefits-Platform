# Startup Benefits & Partnerships Platform

This is a full-stack platform built to bridge the gap between early-stage startups and high-end SaaS tools. Often, the tools you need most as a founder (AWS, Stripe, HubSpot) are the ones that hurt the budget early on. I built this to offer a streamlined way to access those perks while keeping high-value deals secure for verified founders.

---

##  How it Works

### The Core Flow
1. **Explore**: Anyone can see the list of available deals, but high-tier "Locked" benefits are clearly marked.
2. **Join**: Founders create an account (JWT-based session) to begin the claiming process.
3. **Verify**: While the platform has open deals, certain perks require a 'Verified' status (which I've implemented as a check against the user's profile).
4. **Claim & Track**: Once a claim is hit, it's sent to the backend and shows up on the user dashboard with a real-time status tracker (Pending/Approved).

---

##  My Tech Decisions

### Backend: Node.js, Express & MongoDB
I went with a classic **Mongoose** schema setup because the relationship between Users, Deals, and Claims is fairly straightforward but needs strict validation. 
- **Security**: I'm using stateless **JWT** for auth. It's stored in `localStorage` on the frontend and validated via a `protect` middleware on the backend to keep private routes secure.
- **Claim Logic**: When a user tries to claim a deal, the backend doesn't just check if they are logged in—it cross-references the deal's `locked` status with the user's `verified` flag.

### Frontend: Next.js 15 (App Router) & TypeScript
- **State Management**: I kept it simple with React's `useState` and `useEffect`. For a project of this scale, Redux or Context felt like overkill.
- **UI/UX**: I used **Tailwind CSS** for the styling because it allows for rapid, consistent layout building.
- **Animations & 3D**: I used **Framer Motion** for smooth layout transitions and **Three.js** (via React Three Fiber) for an interactive, morphing 3D sphere in the hero section. This adds a "premium" feel while keeping the site fast and responsive.

---

## Production Considerations

If I were to take this live, here are a few things I'd tackle next:
1. **Cookie-based Auth**: Moving the JWT from `localStorage` to an `httpOnly` cookie to prevent XSS attacks.
2. **Document Upload**: Adding a field for founders to upload incorporation papers (using Multer/S3) to automate the verification process.
3. **Admin Dashboard**: Right now, claim approvals are handled via database updates. A proper admin UI would be the next logical step.
4. **Server-side Rendering**: Leveraging Next.js's SSR more heavily for the Deals page to improve SEO and initial load speed.

---

##  Setting Up Locally

### 1. Backend
- `cd backend`
- `npm install`
- Create a `.env` (you'll need `MONGO_URI` and a `JWT_SECRET`).
- Run `node seed.js` to get some initial deals in there.
- Fire it up with `npm run dev` or `node src/server.js`.

### 2. Frontend
- `cd frontend`
- `npm install`
- Run `npm run dev`.

---

## 🌐 Deployment (Bonus)

While optional, this project is structured for easy deployment:
- **Frontend**: Can be deployed to **Vercel** or **Netlify** by pointing to the `frontend` directory.
- **Backend**: Can be deployed to **Render**, **Railway**, or **Heroku**.
- **Database**: Use **MongoDB Atlas** for a production-ready cloud database.

*Note: Ensure the frontend `API_URL` environment variable is updated to point to your deployed backend.*

---
*Developed with a focus on clean code and actual product utility.*
