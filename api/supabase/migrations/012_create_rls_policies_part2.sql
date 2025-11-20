-- 4. RLS POLICIES FOR QUESTIONS
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

-- Workspace users can view workspace questions
CREATE POLICY "Users can view workspace questions"
ON questions FOR SELECT
TO authenticated
USING (workspace_id = public.get_user_workspace(auth.uid()));

-- Authorized users can create questions
CREATE POLICY "Authorized users can create questions"
ON questions FOR INSERT
TO authenticated
WITH CHECK (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'content_creator')
  )
);

-- Question creators can update their questions
CREATE POLICY "Question creators can update their questions"
ON questions FOR UPDATE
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

-- Admins can delete questions
CREATE POLICY "Admins can delete questions"
ON questions FOR DELETE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND public.has_role(auth.uid(), 'admin')
);

-- 5. RLS POLICIES FOR SESSIONS
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

-- Workspace users can view workspace sessions
CREATE POLICY "Users can view workspace sessions"
ON sessions FOR SELECT
TO authenticated
USING (workspace_id = public.get_user_workspace(auth.uid()));

-- Authorized users can create sessions
CREATE POLICY "Authorized users can create sessions"
ON sessions FOR INSERT
TO authenticated
WITH CHECK (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'supervisor')
  )
);

-- Session creators can update their sessions
CREATE POLICY "Session creators can update their sessions"
ON sessions FOR UPDATE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'supervisor')
    OR created_by = auth.uid()
  )
);

-- Admins can delete sessions
CREATE POLICY "Admins can delete sessions"
ON sessions FOR DELETE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND public.has_role(auth.uid(), 'admin')
);

-- 6. RLS POLICIES FOR PARTICIPANTS
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

-- Workspace users can view workspace participants
CREATE POLICY "Users can view workspace participants"
ON participants FOR SELECT
TO authenticated
USING (workspace_id = public.get_user_workspace(auth.uid()));

-- Authorized users can create participants
CREATE POLICY "Authorized users can create participants"
ON participants FOR INSERT
TO authenticated
WITH CHECK (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'supervisor')
  )
);

-- Authorized users can update participants
CREATE POLICY "Authorized users can update participants"
ON participants FOR UPDATE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND (
    public.has_role(auth.uid(), 'admin')
    OR public.has_role(auth.uid(), 'professor')
    OR public.has_role(auth.uid(), 'supervisor')
  )
);

-- Admins can delete participants
CREATE POLICY "Admins can delete participants"
ON participants FOR DELETE
TO authenticated
USING (
  workspace_id = public.get_user_workspace(auth.uid())
  AND public.has_role(auth.uid(), 'admin')
);