
const { test, expect } = require('@playwright/test');

test.describe('API Authentication Tests', () => {

  test('Verify Bearer Token Authentication', async ({ request }) => {

    // Step 1: Login and generate token
    const loginResponse = await request.post(
      'https://dummyjson.com/auth/login',
      {
        data: {
          username: 'emilys',
          password: 'emilyspass'
        }
      }
    );

    expect(loginResponse.status()).toBe(200);

    const loginBody = await loginResponse.json();

    const token = loginBody.accessToken;

    expect(token).toBeTruthy();

    // Step 2: Access protected API using token
    const response = await request.get(
      'https://dummyjson.com/auth/me',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // Step 3: Validate response
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.username).toBe('emilys');

    console.log('Authentication successful');
    console.log('Authenticated User:', responseBody.username);

  });
  test('Verify Invalid Bearer Token', async ({ request }) => {

  const response = await request.get(
    'https://dummyjson.com/auth/me',
    {
      headers: {
        Authorization: 'Bearer invalid_token_12345'
      }
    }
  );

  expect(response.status()).toBe(401);

  const responseBody = await response.json();

  console.log('Invalid Token Response:', responseBody);

});
test('Verify Missing Bearer Token', async ({ request }) => {

  const response = await request.get(
    'https://dummyjson.com/auth/me'
  );

  expect(response.status()).toBe(401);

  console.log('Missing token rejected successfully');

});

});
