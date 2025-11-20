// Test admin client directly
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://yjnnbdoazwtbtuvbfmuw.supabase.co';
const supabaseServiceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlqbm5iZG9hend0YnR1dmJmbXV3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MzMwMzM4OCwiZXhwIjoyMDc4ODc5Mzg4fQ.82DTEnaUBxzLittA-ufZK1bQORM-GXqIpTvSRBNLCQo';

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function testAdminClient() {
  try {
    console.log('Testing admin client...');
    
    // Test creating a user
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: 'testadmin@example.com',
      password: 'password123',
      email_confirm: true,
      user_metadata: {
        first_name: 'Test',
        last_name: 'Admin',
      },
    });

    console.log('Admin client test result:');
    console.log('Data:', data);
    console.log('Error:', error);
    
    if (error) {
      console.error('Admin client error:', error.message);
    } else {
      console.log('Admin client success! User created:', data.user?.id);
    }
    
  } catch (error) {
    console.error('Admin client test failed:', error);
  }
}

testAdminClient();