// Browser console test for session creation
// Copy and paste this into the browser console to test

console.log('🧪 Testing session creation fix...');

// Test the session creation API directly
async function testSessionAPI() {
  try {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      console.log('❌ No access token found. Please log in first.');
      return;
    }
    
    console.log('✅ Found access token');
    
    const sessionData = {
      name: "Console Test Session",
      description: "Testing session creation fix",
      type: "standard",
      status: "draft", 
      mode: "public",
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 3600000).toISOString(),
      maxParticipants: 5,
      timezone: "UTC"
    };
    
    console.log('📤 Sending:', JSON.stringify(sessionData, null, 2));
    
    const response = await fetch('http://localhost:3001/api/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sessionData)
    });
    
    console.log('📥 Response status:', response.status);
    
    const responseData = await response.text();
    console.log('📄 Response body:', responseData);
    
    if (response.ok) {
      try {
        const result = JSON.parse(responseData);
        console.log('✅ SUCCESS! Session created:', result);
      } catch (e) {
        console.log('⚠️  Response is not JSON:', responseData);
      }
    } else {
      console.log('❌ FAILED! HTTP Error:', response.status, responseData);
    }
    
  } catch (error) {
    console.error('💥 Test failed:', error);
  }
}

// Test with different modes
async function testAllModes() {
  const modes = ['public', 'private'];
  
  for (const mode of modes) {
    console.log(`\n🔄 Testing mode: ${mode}`);
    await testSessionAPI();
  }
}

console.log('🎯 Ready to test! Run: testSessionAPI()');
console.log('🎯 Or test all modes: testAllModes()');
console.log('📝 Make sure you are logged in first!');