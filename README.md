# Therapy Session Notes App

## Setup
1. npm install
2. Add your .env variables for Supabase
3. Run: npm run dev

## Supabase
- Table: session_notes
- Edge Function: validate-session-note

## Features
✅ Create session note  
✅ View notes  
✅ Delete note (with confirmation)  
✅ Duration validation via edge function  

## Assumptions
- No authentication
- Simple RLS disabled for demo

## ENV Variables used
VITE_SUPABASE_URL

VITE_SUPABASE_ANON_KEY
