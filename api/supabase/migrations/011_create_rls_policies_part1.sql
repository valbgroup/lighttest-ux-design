-- ROW LEVEL SECURITY (RLS) POLICIES FOR MULTI-TENANCY
-- These policies ensure that users can only access data from their workspace

-- 1. SECURITY DEFINER FUNCTIONS (Helper functions for RLS)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role TEXT)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
SELECT EXISTS (
  SELECT 1
  FROM public.user_roles
  WHERE user_id = _user_id
  AND role = _role
);
$$;

CREATE OR REPLACE FUNCTION public.get_user_workspace(_user_id UUID)
RETURNS UUID
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
SELECT workspace_id
FROM public.workspace_users
WHERE user_id = _user_id
LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.is_workspace_member(_user_id UUID, _workspace_id UUID)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
SELECT EXISTS (
  SELECT 1
  FROM public.workspace_users
  WHERE user_id = _user_id
  AND workspace_id = _workspace_id
);
$$;

-- 2. RLS POLICIES FOR WORKSPACES
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

-- Business admins can view all workspaces
CREATE POLICY "Business admins can view all workspaces"
ON workspaces FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'business_admin'));

-- Workspace users can view their workspace
CREATE POLICY "Workspace users can view their workspace"
ON workspaces FOR SELECT
TO authenticated
USING (id = public.get_user_workspace(auth.uid()));

-- Super admins can update their workspace
CREATE POLICY "Super admins can update their workspace"
ON workspaces FOR UPDATE
TO authenticated
USING (
  id = public.get_user_workspace(auth.uid()) 
  AND public.has_role(auth.uid(), 'super_admin')
);

-- Business admins can manage all workspaces
CREATE POLICY "Business admins can manage all workspaces"
ON workspaces FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'business_admin'));

-- 3. RLS POLICIES FOR TESTS
ALTER TABLE tests ENABLE ROW LEVEL SECURITY;

-- Workspace users can view workspace tests
CREATE POLICY "Users can view workspace tests"
ON tests FOR SELECT
TO authenticated
USING (workspace_id = public.get_user_workspace(auth.uid()));

-- Authorized users can create tests
CREATE POLICY "Authorized users can create tests"
ON tests FOR INSERT
TO authenticated
WITH CHECK (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'content_creator')
  )
);

-- Test creators can update their tests
CREATE POLICY "Test creators can update their tests"
ON tests FOR UPDATE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'content_creator')
    OR created_by = auth.uid()
  )
);

-- Admins can delete tests
CREATE POLICY "Admins can delete tests"
ON tests FOR DELETE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND public.has_role(auth.uid(), 'admin')
);