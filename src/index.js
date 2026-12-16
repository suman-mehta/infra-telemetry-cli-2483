#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { exit, argv, stdout, stderr } from "node:process";

const USAGE = `
Usage: infra-telemetry <log‑file.json>

Provides a concise telemetry summary of cloud infrastructure logs.
`; 

async function main() {
  const args = argv.slice(2);
  if (args.length !== 1 || args[0] === "--help" || args[0] === "-h") {
    stderr.write(USAGE);
    exit(1);
  }
  const logPath = resolve(args[0]);
  let raw;
  try {
    raw = await readFile(logPath, { encoding: "utf8" });
  } catch (e) {
    stderr.write(`Error reading file: ${e.message}
`);
    exit(1);
  }
  let logs;
  try {
    logs = JSON.parse(raw);
  } catch (e) {
    stderr.write(`Invalid JSON format: ${e.message}
`);
    exit(1);
  }
  if (!Array.isArray(logs)) {
    stderr.write(`Log file must contain a JSON array of log entries.
`);
    exit(1);
  }
  const summary = aggregateTelemetry(logs);
  stdout.write(JSON.stringify(summary, null, 2) + "
");
  exit(0);
}

function aggregateTelemetry(logs) {
  const levelCounts = {};
  const serviceCounts = {};
  for (const entry of logs) {
    const level = entry.level ?? "unknown";
    const service = entry.service ?? "unknown";
    levelCounts[level] = (levelCounts[level] || 0) + 1;
    serviceCounts[service] = (serviceCounts[service] || 0) + 1;
  }
  return {
    totalEntries: logs.length,
    levels: levelCounts,
    services: serviceCounts,
    timestamp: new Date().toISOString()
  };
}

await main();
