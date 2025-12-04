-- TEMPORARY FIX: Disable RLS on profiles table for debugging
-- Run this in Supabase SQL Editor to test if RLS is the issue

-- First, check current auth context
SELECT 
    auth.uid() as current_user_id,
    auth.role() as current_role;

-- If auth.uid() is NULL, that's the problem!

-- TEMPORARY: Disable RLS on profiles table (ONLY FOR TESTING)
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- Now try logging in. If it works, RLS was the issue.

-- IMPORTANT: After testing, RE-ENABLE RLS with:
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
