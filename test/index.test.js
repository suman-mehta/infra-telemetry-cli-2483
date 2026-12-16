import test from 'node:test';
import assert from 'node:assert/strict';
import { writeFile, readFile, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';

const CLI_PATH = resolve('src', 'index.js');
const FIXTURE_PATH = resolve('test', 'sample-logs.json');

await test('CLI produces correct telemetry summary', async (t) => {
  const sampleLogs = [
    { level: 'info', service: 'auth' },
    { level: 'error', service: 'payment' },
    { level: 'info', service: 'auth' },
    { level: 'warn', service: 'billing' }
  ];
  await writeFile(FIXTURE_PATH, JSON.stringify(sampleLogs, null, 2), { encoding: 'utf8' });

  const child = spawn('node', [CLI_PATH, FIXTURE_PATH]);
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (data) => (stdout += data.toString()));
  child.stderr.on('data', (data) => (stderr += data.toString()));

  const exitCode = await new Promise((resolve) => child.on('close', resolve));

  assert.equal(exitCode, 0, 'process should exit with code 0');
  assert.equal(stderr, '', 'stderr should be empty on success');
  const result = JSON.parse(stdout);
  assert.equal(result.totalEntries, 4);
  assert.deepEqual(result.levels, { info: 2, error: 1, warn: 1 });
  assert.deepEqual(result.services, { auth: 2, payment: 1, billing: 1 });

  await rm(FIXTURE_PATH);
});
