-- Grant permissions on all tables for proper access control
GRANT SELECT, INSERT, UPDATE, DELETE ON tests TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON questions TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON sessions TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON participants TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON participant_results TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON question_choices TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON test_questions TO anon, authenticated;

-- Grant permissions on frontend views
GRANT SELECT ON frontend_tests TO anon, authenticated;
GRANT SELECT ON frontend_questions TO anon, authenticated;
GRANT SELECT ON frontend_sessions TO anon, authenticated;
GRANT SELECT ON frontend_participants TO anon, authenticated;