const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../server/server');

let server;
let baseUrl;

test.before(async () => {
  await new Promise((resolve) => {
    server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      baseUrl = `http://127.0.0.1:${address.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('Tasks API GET /api/tasks - returns tasks list response', async () => {
  const res = await fetch(`${baseUrl}/api/tasks`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.success, true);
  assert.ok('tasks' in data);
  assert.ok(Array.isArray(data.tasks));
});

test('Tasks API POST /api/tasks - creates task payload validation', async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Automated Test Assignment',
      course: 'CS101',
      category: 'Assignment',
      deadline: new Date(Date.now() + 86400000 * 3).toISOString(),
      effortHours: 4,
      difficulty: 'Medium'
    })
  });

  assert.equal(res.status, 200); // 200 in local fallback or 201 in cloud
  const data = await res.json();
  assert.equal(data.success, true);
  assert.ok(data.task);
  assert.equal(data.task.title, 'Automated Test Assignment');
  assert.ok(data.task.priorityInfo);
});

test('Tasks API POST /api/tasks - rejects missing title with 400', async () => {
  const res = await fetch(`${baseUrl}/api/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: '',
      deadline: new Date().toISOString()
    })
  });

  assert.equal(res.status, 400);
  const data = await res.json();
  assert.equal(data.success, false);
});
