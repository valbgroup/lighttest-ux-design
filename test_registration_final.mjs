import http from 'http';

const testData = {
  email: 'testuser@example.com',
  password: 'password123',
  firstName: 'Test',
  lastName: 'User',
  organizationName: 'Test Corp',
  organizationProfile: 'Professional'
};

const postData = JSON.stringify(testData);

console.log('Testing registration with data:', postData);

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const responseData = JSON.parse(data);
      console.log('Response:', JSON.stringify(responseData, null, 2));
      
      if (res.statusCode === 201 || res.statusCode === 200) {
        console.log('✅ Registration successful!');
      } else {
        console.log('❌ Registration failed:', responseData.message || responseData.error?.message);
      }
    } catch (e) {
      console.log('Raw response:', data);
    }
  });
});

req.on('error', (error) => {
  console.error('❌ Request failed:', error.message);
});

req.write(postData);
req.end();