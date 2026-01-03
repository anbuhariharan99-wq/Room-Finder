# Room Finder - Room Rental Web Application

A modern, full-stack room rental platform built with Next.js, React, TypeScript, and Supabase. Connect room owners with room seekers efficiently.

## ✨ Features

### Room Finder Role
- **Search & Filter Rooms** by location, price, property type, and tenant preference
- **View Detailed Listings** with multiple high-quality images
- **Advanced Filtering** options:
  - Location (city/area)
  - Price range (min-max)
  - Property Type (1BHK, 2BHK, 3BHK, Studio, etc.)
  - Tenant Preference (Bachelor, Family, Female Only, Any)
  - Full-text search by title or description
- **Image Gallery** with thumbnail preview

### Room Owner Role
- **Create Listings** with comprehensive room information
- **Upload Multiple Images** (up to 10 per listing)
- **Edit & Update** existing room listings
- **Delete Listings** along with associated images
- **Manage Images** - add more or remove existing ones
- **Dashboard** to view all your listings at a glance

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15, React 19, TypeScript |
| **Styling** | Tailwind CSS |
| **State** | React Context API |
| **Backend** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth |
| **Storage** | Supabase Storage (Cloud) |
| **Linting** | ESLint |

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.0 or higher
- **npm** (comes with Node.js)
- **Supabase account** (free tier available at https://supabase.com)

### Installation Steps

#### 1. Install Dependencies
```bash
npm install
```

#### 2. Setup Supabase

**Create a Supabase Project:**
1. Go to https://supabase.com and create a new project
2. Wait for the project to initialize (takes ~2 minutes)
3. Copy your **Project URL** and **Anon Key** from project settings

**Create Database Tables:**
- Follow the detailed SQL setup instructions in `SUPABASE_SETUP.md`
- Or use the Supabase Dashboard SQL editor to copy-paste the provided SQL

**Create Storage Bucket:**
1. Go to Storage section in Supabase Dashboard
2. Create a new bucket named: `room-images`
3. Make it public
4. Configure RLS policies (see SUPABASE_SETUP.md)

#### 3. Configure Environment Variables

Create `.env.local` file in the project root:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

#### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Home page (redirects based on role)
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   ├── finder/              # Room Finder routes
│   │   ├── search/page.tsx  # Search & browse rooms
│   │   └── room/[id]/       # Room detail page
│   └── owner/               # Room Owner routes
│       ├── dashboard/       # Owner dashboard
│       ├── add-room/        # Create new listing
│       └── edit-room/[id]/  # Edit listing
├── components/              # Reusable React components
│   ├── RoomCard.tsx         # Room listing card
│   └── SearchFilters.tsx    # Filter component
├── context/
│   └── AuthContext.tsx      # Authentication context
├── lib/
│   ├── supabase.ts          # Supabase client setup
│   └── utils.ts             # Database & utility functions
├── types/
│   └── index.ts             # TypeScript interfaces
└── app/
    ├── globals.css          # Global styles
    └── layout.tsx           # Root layout
```

## 📊 Database Schema

### users Table
```sql
- id (UUID, PK)
- email (unique)
- full_name
- role ('finder' | 'owner')
- created_at
- updated_at
```

### rooms Table
```sql
- id (UUID, PK)
- owner_id (FK to users)
- title
- description
- location
- price (monthly rent)
- property_type
- tenant_preference
- bhk_count
- created_at
- updated_at
```

### room_images Table
```sql
- id (UUID, PK)
- room_id (FK to rooms)
- image_url
- display_order
- created_at
```

## 🔐 Authentication & Security

- **Supabase Auth** handles user authentication
- **Row Level Security (RLS)** policies enforce data access rules:
  - Users can only read their own profile
  - Room Finders can view all room listings
  - Room Owners can only edit/delete their own rooms
- **Password Requirements:** Minimum 6 characters
- All sensitive data is stored server-side

## 🎯 Usage Guide

### For Room Finders

1. **Sign Up**
   - Click "Sign Up" → Select "Room Finder"
   - Fill in your details
   - Verify email (if required by your setup)

2. **Search Rooms**
   - Go to "Search Rooms" page
   - Use filters to narrow down your search
   - Click on any room to see details

3. **View Room Details**
   - See all images in the gallery
   - Check location, price, amenities
   - Contact owner (feature to be added)

### For Room Owners

1. **Sign Up**
   - Click "Sign Up" → Select "Room Owner"
   - Fill in your details

2. **Create Listing**
   - Go to Dashboard
   - Click "Add New Room"
   - Fill in all room details:
     - Title, description
     - Location (city/area)
     - Monthly rent
     - Property type & BHK
     - Tenant preferences
   - Upload images (up to 10)
   - Click "Create Listing"

3. **Manage Listings**
   - View all your listings on Dashboard
   - Click "Edit" to modify details or images
   - Click "Delete" to remove a listing
   - Add more images to existing listings

## 🚢 Deployment

### Deploy to Vercel (Recommended)

```bash
# Push code to GitHub
git push origin main

# Go to Vercel dashboard
# Import your GitHub repository
# Add environment variables in Vercel settings:
# - NEXT_PUBLIC_SUPABASE_URL
# - NEXT_PUBLIC_SUPABASE_ANON_KEY
# - Click Deploy
```

### Deploy to Other Platforms

This project works with any Node.js hosting:
- **Netlify**
- **Railway**
- **Render**
- **AWS Amplify**
- **Self-hosted (VPS)**

## 🐛 Troubleshooting

### Build Errors
- **"Cannot find module"** → Run `npm install`
- **TypeScript errors** → Run `npm run lint -- --fix`

### Runtime Errors
- **"Missing Supabase credentials"** → Check `.env.local` file
- **"Supabase client not initialized"** → Verify URL and key are correct
- **"Images not uploading"** → Check storage bucket permissions

### Database Issues
- **"Users table not found"** → Run SQL setup from SUPABASE_SETUP.md
- **"Insert failed"** → Check RLS policies in Supabase Dashboard

### Authentication Issues
- **"Cannot sign up"** → Check email format, password requirements (min 6 chars)
- **"Auto-logout on refresh"** → Clear browser cache, check session settings

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🚀 Future Roadmap

- [ ] Direct messaging between owner and finder
- [ ] User profiles with ratings/reviews
- [ ] Favorites/Wishlist feature
- [ ] Advanced filters (amenities, parking, etc.)
- [ ] Payment & booking integration
- [ ] Email & SMS notifications
- [ ] Mobile app (React Native)
- [ ] Video room tours
- [ ] AI-powered recommendations

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint checks
npm run lint -- --fix    # Auto-fix linting issues
```

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - Feel free to use this project for learning and development!

## 💡 Tips

- **For Testing:** Create test accounts for both roles to fully experience the app
- **For Production:** Set up proper email verification and password reset flows
- **For Scale:** Consider adding caching, pagination, and database indexing
- **For Security:** Enable 2FA and implement rate limiting

---

**Built with ❤️ for learning and development**
