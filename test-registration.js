// Simple test script for registration
const testRegistration = async () => {
  try {
    const response = await fetch('http://localhost:3001/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
        organizationName: 'Test Org',
        organizationProfile: 'Professional'
      })
    });

    const data = await response.json();
    console.log('Response status:', response.status);
    console.log('Response data:', data);
    
    if (!response.ok) {
      console.error('Registration failed:', data);
    } else {
      console.log('Registration successful:', data);
    }
  } catch (error) {
    console.error('Network error:', error);
  }
};

testRegistration();