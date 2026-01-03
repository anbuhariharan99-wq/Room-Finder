# 🚀 Room Finder - Getting Started Guide

Welcome to your Room Finder application! This guide will help you get started quickly.

## ⚡ 5-Minute Quick Start

### Step 1: Install & Run (2 minutes)
```bash
npm install
npm run dev
```

### Step 2: Configure Supabase (3 minutes)

**Create Project:**
1. Go to https://supabase.com → Sign up/Login
2. Create a new project
3. Copy your **Project URL** and **Anon Key**

**Create `.env.local`:**
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
```

### Step 3: Setup Database

1. Go to Supabase Dashboard → SQL Editor
2. Copy the SQL from `SUPABASE_SETUP.md`
3. Run each SQL block:
   - Create `users` table
   - Create `rooms` table
   - Create `room_images` table
4. Create `room-images` storage bucket

### Step 4: Test the App

1. Open http://localhost:3000
2. Sign up as "Room Finder"
3. Sign up as "Room Owner"
4. Create a test listing
5. Search for rooms

**Done! 🎉**

---

## 📖 Detailed Guides

For more information, see these files:

| Document | Purpose |
|----------|---------|
| **README.md** | Quick overview and links |
| **README_DETAILED.md** | Complete feature documentation |
| **SUPABASE_SETUP.md** | Database SQL scripts |
| **DEPLOYMENT_GUIDE.md** | Production deployment |
| **PROJECT_SUMMARY.md** | What was built |

---

## 🎯 First Tasks

### For Testing Locally

1. **Create Test Accounts**
   ```
   Finder Account:
   - Email: finder@test.com
   - Password: test123456
   - Role: Room Finder
   
   Owner Account:
   - Email: owner@test.com
   - Password: test123456
   - Role: Room Owner
   ```

2. **Create Test Listing (as Owner)**
   - Go to Dashboard
   - Click "Add New Room"
   - Fill details:
     - Title: "Cozy 2BHK Near Metro"
     - Description: "Furnished 2BHK..."
     - Location: "Bangalore"
     - Price: "20000"
     - Type: "2BHK"
     - Preference: "Any"
   - Upload 2-3 images
   - Create

3. **Search Rooms (as Finder)**
   - Go to "Search Rooms"
   - Try different filters
   - Click on a room to view details
   - Browse image gallery

---

## 🔧 Important Commands

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)

# Building
npm run build            # Build for production
npm start                # Run production build locally

# Code Quality
npm run lint             # Check code with ESLint
npm run lint -- --fix    # Auto-fix linting issues
```

---

## 📁 Key Files & Folders

### Pages (User-facing)
```
src/app/
├── login/          - Login page
├── signup/         - Sign up page
├── finder/         - Room Finder pages
│   ├── search/     - Browse & search rooms
│   └── room/[id]/  - Room details
└── owner/          - Room Owner pages
    ├── dashboard/  - View all listings
    ├── add-room/   - Create new listing
    └── edit-room/  - Edit existing listing
```

### Components
```
src/components/
├── RoomCard.tsx       - Room listing card component
└── SearchFilters.tsx  - Filter component
```

### Core Logic
```
src/
├── context/AuthContext.tsx  - Authentication & user state
├── lib/supabase.ts          - Supabase client setup
├── lib/utils.ts             - Database queries
└── types/index.ts           - TypeScript types
```

---

## 🚀 Deployment

When ready to go live, see **DEPLOYMENT_GUIDE.md** for:
- **Vercel** (recommended - easiest)
- **Railway** (simple cloud hosting)
- **Self-hosted** (VPS with full control)

---

## ❓ Common Issues & Solutions

### Issue: "Cannot find module Supabase"
**Solution:** Run `npm install`

### Issue: ".env.local not found"
**Solution:** 
```bash
cp .env.local.example .env.local
# Then edit and add your credentials
```

### Issue: "Cannot connect to Supabase"
**Solution:**
1. Check `.env.local` has correct URL and key
2. Verify Supabase project is active
3. Check internet connection

### Issue: "Images not uploading"
**Solution:**
1. Check `room-images` bucket exists
2. Verify bucket is public
3. Check CORS settings in Supabase

### Issue: "Can't sign up"
**Solution:**
1. Password must be 6+ characters
2. Email must be valid format
3. Check tables exist in Supabase

---

## 📚 Learning Resources

- **Next.js:** https://nextjs.org/docs
- **React:** https://react.dev
- **Supabase:** https://supabase.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs

---

## 🎯 What You Can Do

### Room Finders Can:
✅ Search for rooms  
✅ Filter by location, price, type  
✅ View room details  
✅ Browse image galleries  

### Room Owners Can:
✅ Create room listings  
✅ Upload multiple images  
✅ Edit listings  
✅ Delete listings  
✅ Manage images  

---

## 🔐 Security & Privacy

- Your password is secured by Supabase Auth
- Personal data is stored in encrypted database
- Images are stored in secure cloud storage
- Only you can edit/delete your listings

---

## 💡 Tips & Tricks

1. **Test Filters:** Use Search page to test all filter combinations
2. **Multiple Images:** Try uploading 3-5 images per room for best results
3. **Pricing:** Use realistic prices to test sorting
4. **Locations:** Test with real city names (Bangalore, Delhi, Mumbai, etc.)

---

## ✨ Features Summary

| Feature | Finder | Owner |
|---------|--------|-------|
| Sign up | ✅ | ✅ |
| Login | ✅ | ✅ |
| Search rooms | ✅ | ❌ |
| Filter rooms | ✅ | ❌ |
| View details | ✅ | ❌ |
| Create listing | ❌ | ✅ |
| Edit listing | ❌ | ✅ |
| Delete listing | ❌ | ✅ |
| Upload images | ❌ | ✅ |
| View dashboard | ❌ | ✅ |

---

## 🎓 Project Structure at a Glance

```
Room Finder/
│
├── src/
│   ├── app/              # Pages (routing)
│   ├── components/       # Reusable components
│   ├── context/          # Auth context
│   ├── lib/              # Utilities & Supabase
│   └── types/            # TypeScript types
│
├── Documentation/
│   ├── README.md         # Quick start
│   ├── README_DETAILED.md     # Complete guide
│   ├── SUPABASE_SETUP.md      # Database setup
│   ├── DEPLOYMENT_GUIDE.md    # Production
│   └── PROJECT_SUMMARY.md     # What was built
│
├── Configuration/
│   ├── package.json      # Dependencies
│   ├── next.config.ts    # Next.js config
│   ├── tsconfig.json     # TypeScript config
│   └── tailwind.config.ts # Tailwind config
│
└── Environment/
    └── .env.local        # Your credentials (not in git)
```

---

## 🔗 Quick Links

- 📖 **Documentation:** Check README.md for links
- 🗄️ **Database Setup:** See SUPABASE_SETUP.md
- 🚀 **Deployment:** See DEPLOYMENT_GUIDE.md
- 📊 **Project Info:** See PROJECT_SUMMARY.md

---

## ✅ Checklist: Getting Started

- [ ] Run `npm install`
- [ ] Create Supabase project
- [ ] Get Supabase URL and Key
- [ ] Create `.env.local` file
- [ ] Add credentials to `.env.local`
- [ ] Run SQL setup in Supabase
- [ ] Create `room-images` bucket
- [ ] Run `npm run dev`
- [ ] Sign up as Room Finder
- [ ] Sign up as Room Owner
- [ ] Create a test listing
- [ ] Search for test listing
- [ ] View room details

---

## 🎉 You're All Set!

Your Room Finder application is ready to use!

**Start developing:**
```bash
npm run dev
```

**Questions?** Check the documentation files listed above.

**Ready to deploy?** See DEPLOYMENT_GUIDE.md for instructions.

---

**Happy coding! 🚀**

*Built with Next.js, React, TypeScript, and Supabase*
