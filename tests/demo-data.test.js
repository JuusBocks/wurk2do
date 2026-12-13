import assert from 'node:assert/strict';
import test from 'node:test';
import { makeDemoData } from '../src/demoData.js';

test('demo is deterministic, covered across the week, and independent per launch', () => {
  const first = makeDemoData(100);
  assert.deepEqual(first, makeDemoData(100));
  assert.equal(Object.keys(first.tasks).length, 7);
  const tasks = Object.values(first.tasks).flat();
  assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length);
  assert.ok(tasks.some(task => task.completed));
  assert.ok(tasks.some(task => !task.completed));
  first.tasks.Monday.splice(0, 1);
  assert.equal(makeDemoData(100).tasks.Monday.length, 2);
});

test('samples use the calendar’s supported time prefixes, not a separate startTime field', () => {
  const { tasks } = makeDemoData(100);
  const all = Object.values(tasks).flat();
  assert.ok(all.every(task => /^(?:[1-9]|1[0-2]) (?:AM|PM) - .+/.test(task.text)));
  assert.equal(tasks.Monday[0].text, '9 AM - Plan the week');
  assert.equal(tasks.Tuesday[1].text, '2 PM - Write launch checklist');
  assert.equal(all.length, 9);
  assert.equal(all.filter(task => task.completed).length, 2);
});
