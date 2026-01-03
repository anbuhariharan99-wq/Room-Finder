# Complete Setup & Deployment Guide

## Part 1: Local Development Setup

### Step 1: Initial Project Setup

```bash
# Navigate to project directory
cd "Room Finder"

# Install dependencies
npm install

# Verify installation
npm run build
```

### Step 2: Supabase Configuration

#### Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Create a new project
4. Choose a strong database password
5. Select your region closest to your location
6. Wait for initialization (2-5 minutes)

#### Get Your Credentials
1. Go to **Project Settings** → **API**
2. Copy the **Project URL**
3. Copy the **Anon Key** (public, safe to expose in frontend)
4. Keep **Service Role Key** safe (never expose in frontend)

#### Create `.env.local` File
```bash
# Copy template
cp .env.local.example .env.local

# Edit .env.local and add:
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

#### Setup Database Tables

In Supabase Dashboard, go to **SQL Editor** and run these queries:

**1. Create Users Table**
```sql
create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  role text not null check (role in ('finder', 'owner')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table users enable row level security;

create policy "Users can read their own profile" on users
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on users
  for update using (auth.uid() = id);
```

**2. Create Rooms Table**
```sql
create table rooms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references users(id) on delete cascade,
  title text not null,
  description text not null,
  location text not null,
  price integer not null,
  property_type text not null,
  tenant_preference text not null,
  bhk_count integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

alter table rooms enable row level security;

create policy "Anyone can read published rooms" on rooms
  for select using (true);

create policy "Owners can insert their own rooms" on rooms
  for insert with check (auth.uid() = owner_id);

create policy "Owners can update their own rooms" on rooms
  for update using (auth.uid() = owner_id);

create policy "Owners can delete their own rooms" on rooms
  for delete using (auth.uid() = owner_id);
```

**3. Create Room Images Table**
```sql
create table room_images (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references rooms(id) on delete cascade,
  image_url text not null,
  display_order integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table room_images enable row level security;

create policy "Anyone can read room images" on room_images
  for select using (true);

create policy "Owners can manage their room images" on room_images
  for insert with check (
    auth.uid() = (select owner_id from rooms where id = room_id)
  );

create policy "Owners can delete their room images" on room_images
  for delete using (
    auth.uid() = (select owner_id from rooms where id = room_id)
  );
```

#### Create Storage Bucket

1. Go to **Storage** in Supabase Dashboard
2. Click **Create a new bucket**
3. Name it: `room-images`
4. **Uncheck** "Private bucket" (make it public)
5. Click **Create bucket**

#### Configure CORS for Storage

In Supabase Dashboard → Storage → room-images bucket:

1. Click the **bucket name**
2. Go to **Configuration** tab
3. Add allowed origins:
   ```
   http://localhost:3000
   https://yourdomain.com
   ```

### Step 3: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Step 4: Test the Application

**Create Test Accounts:**

1. **Room Finder Account**
   - Click "Sign Up"
   - Select "Room Finder"
   - Fill email, password, name
   - Click "Sign Up"

2. **Room Owner Account**
   - Click "Sign Up"
   - Select "Room Owner"
   - Fill email, password, name
   - Click "Sign Up"

**Test Room Owner Features:**
- Click "Add New Room"
- Fill all details
- Upload 2-3 test images
- Create listing
- View in Dashboard
- Edit and Delete listings

**Test Room Finder Features:**
- Search for rooms
- Use different filters
- View room details
- See image gallery

---

## Part 2: Deployment to Production

### Option A: Deploy to Vercel (Recommended)

#### Prerequisites
- GitHub account
- Vercel account (free)

#### Steps

1. **Push Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/room-finder.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel project settings
   - Go to **Environment Variables**
   - Add:
     ```
     NEXT_PUBLIC_SUPABASE_URL = your_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY = your_key
     ```
   - Click "Deploy"

4. **Update Supabase CORS**
   - In Supabase Storage bucket configuration
   - Add your Vercel domain to allowed origins:
     ```
     https://your-project.vercel.app
     ```

#### Domain Setup (Optional)
1. Buy a domain (Namecheap, GoDaddy, etc.)
2. In Vercel project settings → Domains
3. Add your domain
4. Follow DNS configuration steps

### Option B: Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click "Deploy"
6. Update Supabase CORS with Railway domain

### Option C: Self-Hosted (VPS)

#### Requirements
- Ubuntu 20.04+ server
- Node.js 18+
- PM2 (process manager)
- Nginx (reverse proxy)

#### Setup Steps

```bash
# SSH into your server
ssh root@your_server_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Install PM2
npm install -g pm2

# Clone repository
git clone https://github.com/yourusername/room-finder.git
cd room-finder

# Create .env.local with production values
nano .env.local
# Add:
# NEXT_PUBLIC_SUPABASE_URL=...
# NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start "npm start" --name "room-finder"
pm2 startup
pm2 save
```

#### Setup Nginx Reverse Proxy

```bash
# Create nginx config
nano /etc/nginx/sites-available/room-finder

# Add:
server {
  listen 80;
  server_name your_domain.com;

  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}

# Enable site
ln -s /etc/nginx/sites-available/room-finder /etc/nginx/sites-enabled/

# Test config
nginx -t

# Restart nginx
systemctl restart nginx
```

#### Setup SSL Certificate (Let's Encrypt)

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get certificate
certbot --nginx -d your_domain.com

# Auto-renew
systemctl enable certbot.timer
systemctl start certbot.timer
```

---

## Part 3: Post-Deployment Tasks

### 1. Update Supabase CORS Settings

Add your production domain:
```
https://your-domain.com
```

### 2. Test All Features

- [ ] User registration (both roles)
- [ ] User login
- [ ] Room owner can create listings
- [ ] Room owner can upload images
- [ ] Room finder can search rooms
- [ ] Room finder can view details
- [ ] Filters work correctly
- [ ] Image gallery works

### 3. Setup Monitoring

**For Vercel:**
- Enable Analytics in project settings
- Set up error tracking with Sentry

**For Self-Hosted:**
```bash
# Install monitoring
pm2 monitor
```

### 4. Backup Configuration

**Supabase Backups:**
- Go to Project Settings → Backups
- Enable automated backups
- Test restore procedure

### 5. Performance Optimization

```bash
# Analyze bundle size
npm run build

# Check performance metrics
# Use Lighthouse in browser DevTools
```

---

## Part 4: Maintenance & Security

### Regular Tasks

```bash
# Weekly
npm update
npm audit
# Fix any vulnerabilities

# Monthly
- Review Supabase logs
- Check error tracking
- Update RLS policies if needed
- Backup database

# Quarterly
- Security audit
- Performance optimization
- User feedback review
- Feature planning
```

### Security Checklist

- [ ] Environment variables stored securely
- [ ] RLS policies enabled on all tables
- [ ] CORS properly configured
- [ ] No API keys in code
- [ ] HTTPS enabled
- [ ] SSL certificate valid
- [ ] Rate limiting enabled (if available)
- [ ] Error messages don't expose internals

---

## Troubleshooting Deployment

### Build Fails on Vercel
```
Solution: Check Node version compatibility
- Vercel uses Node 18 by default
- Ensure package.json has compatible versions
```

### Images Don't Load
```
Solution: Check CORS and bucket permissions
- Verify bucket is public
- Check allowed origins in Supabase
- Test with direct URL
```

### Database Connection Fails
```
Solution: Verify environment variables
- Check NEXT_PUBLIC_SUPABASE_URL spelling
- Ensure key hasn't been regenerated
- Test connection in browser console:
  fetch('https://your-url/rest/v1/rooms')
```

### Slow Performance
```
Solution: Add caching and optimization
- Enable Vercel caching
- Optimize images (use WebP)
- Add database indexes
- Implement pagination
```

---

## Support & Resources

- **Supabase Docs:** https://supabase.com/docs
- **Next.js Docs:** https://nextjs.org/docs
- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://docs.railway.app

---

**Congratulations! Your Room Finder app is now live! 🎉**
