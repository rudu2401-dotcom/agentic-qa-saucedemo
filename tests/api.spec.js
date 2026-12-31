
const { test, expect } = require('@playwright/test');

test('Verify GET API request', async ({ request }) => {

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // Validate response
    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody).toHaveProperty('title');

    console.log(responseBody);
});

test('Verify POST API request', async ({ request }) => {

    const response = await request.post(
        'https://jsonplaceholder.typicode.com/posts',
        {
            data: {
                title: 'Playwright API Testing',
                body: 'Learning POST request automation',
                userId: 1
            }
        }
    );

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Playwright API Testing');
    expect(responseBody.userId).toBe(1);

    console.log(responseBody);
});

test('Verify PUT API request', async ({ request }) => {

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                id: 1,
                title: 'Updated Playwright Title',
                body: 'Updated using PUT request',
                userId: 1
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Updated Playwright Title');
    expect(responseBody.id).toBe(1);

    console.log(responseBody);
});

test('Verify PATCH API request', async ({ request }) => {

    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'Partially Updated Title'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.title).toBe('Partially Updated Title');
    expect(responseBody.id).toBe(1);

    console.log(responseBody);
});

test('Verify DELETE API request', async ({ request }) => {

    const response = await request.delete(
        'https://jsonplaceholder.typicode.com/posts/1'
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // Validate response
    const responseBody = await response.json();

    expect(responseBody).toEqual({});

    console.log('Resource deleted successfully');
});


test('Verify ReqRes API Key Authentication', async ({ request }) => {
  const apiKey = process.env.REQRES_API_KEY;

  expect(apiKey).toBeTruthy();

  const response = await request.get(
    'https://reqres.in/api/users?page=2',
    {
      headers: {
        'x-api-key': apiKey
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.data.length).toBeGreaterThan(0);

  console.log('ReqRes API authentication successful');
  console.log('Users fetched:', responseBody.data.length);
});
