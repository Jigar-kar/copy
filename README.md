# 3D Jewelry Customizer E-commerce

Production-ready starter for a full-stack jewelry customization platform inspired by ijewel3d.

## Folder Structure
- `client/` React + Vite + Tailwind + React Three Fiber storefront
- `server/` Express + MongoDB REST API, auth, checkout orchestration

## Core Features
- JWT auth (`/api/auth`)
- Products (`/api/products`) with admin CRUD and model upload placeholder to S3 service
- Cart + persistent customization (`/api/cart`)
- Orders + checkout for Stripe/Razorpay (`/api/orders`)
- 3D viewer with physically based materials, orbit control, HDR environment, sparkle shader, live engraving text, and WebXR session trigger
- Auto pricing from metal weight + stone carat + size/engraving modifiers

## Local Setup
1. Copy env values:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. Run MongoDB (Docker recommended):
   ```bash
   docker compose up mongodb -d
   ```
4. Start apps:
   ```bash
   cd server && npm run dev
   cd client && npm run dev
   ```

## API Map
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/:slug`
- `POST /api/products` (admin)
- `GET /api/cart` / `POST /api/cart` / `DELETE /api/cart/:itemId`
- `POST /api/orders/checkout`
- `GET /api/orders/mine`
- `GET /api/orders/admin/all` (admin)

## Deployment
- Build with Docker:
  ```bash
  docker compose up --build
  ```
- Configure real S3 upload in `server/src/services/s3Service.js`.
- Add HTTPS + secure cookie/token strategy for production domain.
- Configure Stripe/Razorpay webhook handlers for payment confirmation.
