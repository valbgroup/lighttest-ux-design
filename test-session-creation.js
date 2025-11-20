// Test script to verify session creation works
const API_BASE_URL = 'http://localhost:3001/api';

async function testSessionCreation() {
  console.log('🧪 Testing session creation...');
  
  try {
    // First, let's get a valid token (you'll need to replace this with a real token)
    const token = localStorage.getItem('accessToken');
    
    if (!token) {
      console.log('❌ No token found. Please log in first.');
      return;
    }
    
    console.log('✅ Token found:', token.substring(0, 20) + '...');
    
    // Test session creation with minimal data
    const sessionData = {
      name: "Test Session",
      description: "Test session for debugging",
      type: "standard",
      status: "draft",
      mode: "public",
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 3600000).toISOString(),
      maxParticipants: 10,
      timezone: "UTC"
    };
    
    console.log('📤 Sending session data:', JSON.stringify(sessionData, null, 2));
    
    const response = await fetch(`${API_BASE_URL}/sessions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sessionData)
    });
    
    console.log('📥 Response status:', response.status);
    
    const responseText = await response.text();
    console.log('📄 Raw response:', responseText);
    
    if (!response.ok) {
      console.log('❌ Session creation failed:', response.status, responseText);
      return;
    }
    
    try {
      const result = JSON.parse(responseText);
      console.log('✅ Session created successfully:', result);
    } catch (e) {
      console.log('⚠️  Could not parse JSON response:', e);
    }
    
  } catch (error) {
    console.error('💥 Test failed with error:', error);
  }
}

// Run the test
testSessionCreation();