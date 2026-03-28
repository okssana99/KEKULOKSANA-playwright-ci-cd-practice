import { test, expect } from '@playwright/test';

/* ------------------------------------------
Етап 2: Реалізація GET-запиту (читання даних)
------------------------------------------ */
test('Отримання поста з id = 1 (GET)', async ({ request }) => {

  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  expect(response).toBeOK();

  const body = await response.json();

  expect(body).toMatchObject({
    id: 1,
    userId: 1
  });

  expect(typeof body.title).toBe('string');

});

/* ------------------------------------------
Етап 3: Реалізація POST-запиту (створення ресурсу)
------------------------------------------ */
test('Створення нового поста через POST', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Мій тестовий пост',
      body: 'Це зміст мого запиту',
      userId: 1
    },
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    }
  });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.title).toBe('Мій тестовий пост');
  expect(body).toHaveProperty('id');

});

/* ------------------------------------------
Завдання 1: Валідація отримання списку ресурсів (GET)
------------------------------------------ */
test('Валідація отримання списку постів (GET)', async ({ request }) => {

  const response = await request.get('https://jsonplaceholder.typicode.com/posts');

  expect(response).toBeOK();

  const body = await response.json();

  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);

});

/* ------------------------------------------
Завдання 2: Створення ресурсу з повною перевіркою полів (POST)
------------------------------------------ */
test('Створення ресурсу з перевіркою полів (POST)', async ({ request }) => {

  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'Automation test post',
      body: 'Testing API with Playwright',
      userId: 5
    }
  });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body).toMatchObject({
    title: 'Automation test post',
    body: 'Testing API with Playwright'
  });

  expect(body).toHaveProperty('id');

});

/* ------------------------------------------
Завдання 3: Негативний тест: обробка помилки "Ресурс не знайдено" (GET)
------------------------------------------ */
test('Негативний тест: ресурс не знайдено (GET 404)', async ({ request }) => {

  const response = await request.get('https://jsonplaceholder.typicode.com/posts/9999');

  expect(response.status()).toBe(404);
  expect(response.ok()).toBeFalsy();

});

/* ------------------------------------------
Завдання 4: Видалення ресурсу та перевірка ідемпотентності (DELETE)
------------------------------------------ */
test('Видалення ресурсу та перевірка ідемпотентності (DELETE)', async ({ request }) => {

  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toEqual({});

  const secondResponse = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

  expect(secondResponse.status()).toBe(200);

});