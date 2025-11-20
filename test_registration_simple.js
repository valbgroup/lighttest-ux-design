async function testRegistration() {
  try {
    const response = await fetch('http://localhost:3001/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'test5@example.com',
        password: 'password123',
        firstName: 'Test5',
        lastName: 'User',
        organizationName: 'Test Organization 5',
        organizationProfile: 'Education'
      }),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Registration failed' }));
      throw new Error(error.message || 'Registration failed');
    }

    const data = await response.json();
    console.log('Registration successful:', JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Registration failed:', error.message);
  }
}

testRegistration();