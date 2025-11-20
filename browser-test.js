// Test registration through browser console
async function testRegistration() {
  try {
    const response = await fetch('http://localhost:3001/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'testuser@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
        organizationName: 'Test Organization',
        organizationProfile: 'Professional'
      })
    });

    const data = await response.json();
    console.log('Registration response:', data);
    
    if (!response.ok) {
      console.error('Registration failed:', data);
    } else {
      console.log('Registration successful:', data);
    }
  } catch (error) {
    console.error('Network error:', error);
  }
}

// Call this function in the browser console
testRegistration();