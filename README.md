# Room Finder - Room Rental Web Application

A modern, full-stack room rental platform built with Next.js, React, TypeScript, and Supabase. Connect room owners with room seekers.

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Authentication, Database, Storage)
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage

## Getting Started

## 📚 Documentation

Complete guides are available in the following files:

- **[README_DETAILED.md](./README_DETAILED.md)** - Comprehensive features guide and usage instructions
- **[SUPABASE_SETUP.md](./SUPABASE_SETUP.md)** - Database setup and Supabase configuration
- **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** - Production deployment to Vercel, Railway, or self-hosted

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm (Node Package Manager)
- Supabase account (free tier available)

### Setup

1. Install dependencies:
  ```bash
  npm install
  ```

2. Configure Supabase (follow [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)):
  - Create `.env.local` file
  - Add your Supabase credentials
  - Create database tables
  - Create storage bucket

3. Run development server:
  ```bash
  npm run dev
  ```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/           # Next.js pages
├── components/    # React components
├── context/       # Auth context
├── lib/          # Supabase & utilities
└── types/        # TypeScript types
```

## ✨ Key Features

### Room Finder
- Search rooms with advanced filters
- View detailed listings with image galleries
- Filter by location, price, property type, tenant preference

### Room Owner
- Create and manage room listings
- Upload multiple images per listing
- Edit and delete listings
- Dashboard for overview

## 🛠 Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Auth, Storage)
- **State:** React Context API
- **Linting:** ESLint

## 📦 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm start        # Production server
npm run lint     # ESLint check
```

## 🌐 Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for instructions:
- **Vercel** (recommended) - One-click deployment
- **Railway** - Simple cloud hosting
- **Self-hosted** - VPS with Nginx

## 🔐 Authentication & Security

- Supabase Auth with email/password
- Role-based access control (Finder vs Owner)
- Row Level Security on all tables
- Secure image storage with CORS configuration

## 📄 License

MIT - Open for learning and development.
