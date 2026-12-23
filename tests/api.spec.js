const { test, expect } = require('@playwright/test');

const BASE = 'https://jsonplaceholder.typicode.com';

test('GET one post', async ({ request }) => {
  const res = await request.get(`${BASE}/posts/1`);
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('title');
});

test('GET all posts returns 100 items', async ({ request }) => {
  const res = await request.get(`${BASE}/posts`);
  expect(res.ok()).toBeTruthy();
  const body = await res.json();
  expect(body).toHaveLength(100);
});

test('POST creates a post', async ({ request }) => {
  const res = await request.post(`${BASE}/posts`, {
    data: { title: 'My test', body: 'hello', userId: 1 },
  });
  expect(res.status()).toBe(201);
  const body = await res.json();
  expect(body.title).toBe('My test');
});

test('GET missing post returns 404', async ({ request }) => {
  const res = await request.get(`${BASE}/posts/9999`);
  expect(res.status()).toBe(404);
});