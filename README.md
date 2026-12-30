# Karibu Near KE

Location-based matchmaking website for people in Kenya.

## Core Idea
Users create profiles, share location (with permission), and discover nearby people by county, distance, age, interests, etc. Swipe/like, match, and chat.

## Features (MVP to Full)
1. User registration/login (Supabase Auth)
2. Profile setup (photos, bio, interests, county)
3. GPS/location tracking + nearby queries
4. Matching / swipe algorithm
5. Real-time chat
6. Photo uploads (Supabase Storage)
7. Notifications
8. Safety/report system
9. Premium / M-Pesa (optional later)

## Tech Stack
- **Frontend**: Next.js (React) — deploy on **Netlify**
- **Backend / Auth / DB / Realtime / Storage**: Supabase (PostgreSQL + PostGIS for location)
- **Hosting**: Netlify (connected to this GitHub repo for continuous deployment)
- **Maps**: Browser Geolocation API + optional Mapbox/Google

## Quick Start
1. Clone this repo
2. Create a free Supabase project at supabase.com
3. Enable PostGIS extension in Supabase SQL editor
4. Set up tables (users, profiles, likes, matches, messages)
5. Add environment variables to Netlify
6. Connect this repo to a new Netlify site for auto-deploys

See `/docs` or comments in code for more.

Built for Kenyan users — support for counties (Nairobi, Mombasa, Kisumu, etc.), local vibes.
