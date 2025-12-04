-- Fix missing profiles for existing users
-- Run this in your Supabase SQL Editor

-- First, let's check what users exist without profiles
SELECT 
    u.id,
    u.email,
    u.raw_user_meta_data->>'role' as intended_role,
    u.raw_user_meta_data->>'full_name' as full_name,
    u.created_at,
    p.id as profile_exists
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE p.id IS NULL;

-- Create missing profiles for users that don't have them
INSERT INTO public.profiles (id, full_name, role, created_at, updated_at)
SELECT 
    u.id,
    u.raw_user_meta_data->>'full_name',
    COALESCE(
        CASE 
            WHEN u.raw_user_meta_data->>'role' IN ('client', 'participant', 'admin') 
            THEN u.raw_user_meta_data->>'role'
            ELSE 'client' -- Default to client if role is missing or invalid
        END,
        'client'
    ),
    u.created_at,
    NOW()
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE p.id IS NULL
ON CONFLICT (id) DO NOTHING;

-- Create missing organizations for client users who don't have one
INSERT INTO public.organizations (owner_id, name, plan_profile, created_at, updated_at)
SELECT 
    p.id,
    COALESCE(
        (SELECT raw_user_meta_data->>'organization_name' FROM auth.users WHERE id = p.id),
        'My Organization'
    ),
    COALESCE(
        (SELECT raw_user_meta_data->>'profile' FROM auth.users WHERE id = p.id),
        'Professional'
    ),
    NOW(),
    NOW()
FROM public.profiles p
LEFT JOIN public.organizations o ON p.id = o.owner_id
WHERE p.role = 'client' AND o.id IS NULL
ON CONFLICT DO NOTHING;

-- Verify the fix
SELECT 
    u.id,
    u.email,
    p.role,
    p.full_name,
    o.name as org_name,
    o.plan_profile
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
LEFT JOIN public.organizations o ON p.id = o.owner_id
ORDER BY u.created_at DESC
LIMIT 10;
