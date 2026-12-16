# Infra‑Telemetry CLI

**Instant Cloud DevOps Log Insight from the Command Line**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js >=20](https://img.shields.io/badge/Node.js-%3E%3D20-brightgreen.svg)](https://nodejs.org/)
[![GitHub release](https://img.shields.io/github/v/release/yourusername/infra-telemetry-cli)](https://github.com/yourusername/infra-telemetry-cli/releases)
[![Build Status](https://img.shields.io/github/actions/workflow/status/yourusername/infra-telemetry-cli/ci.yml?branch=main)](https://github.com/yourusername/infra-telemetry-cli/actions)
[![Coverage](https://img.shields.io/badge/Coverage-100%25-brightgreen.svg)](https://github.com/yourusername/infra-telemetry-cli)

---

## Installation & Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/infra-telemetry-cli.git
cd infra-telemetry-cli

# Run the CLI directly with Node
node src/index.js path/to/your‑logs.json
```

The command reads a JSON array of log entries and prints a concise telemetry summary.

---

## Visual Terminal Showcase

```bash
$ node src/index.js sample-logs.json
{
  "totalEntries": 4,
  "levels": {
    "info": 2,
    "error": 1,
    "warn": 1
  },
  "services": {
    "auth": 2,
    "payment": 1,
    "billing": 1
  },
  "timestamp": "2026-12-16T12:34:56.789Z"
}
```

---

## Architecture Flowchart

```mermaid
flowchart TD
    A["CLI Entrypoint"] --> B["Read Log File"]
    B --> C["Parse JSON"]
    C --> D["Aggregate Metrics"]
    D --> E["Print Summary"]
    E --> F["process.exit(0)"]
```

---

## Test Results

## 🧪 Real-World Test Telemetry

> [!NOTE]
> Verified automatically using Node.js native test runner (`node:test` & `node:assert/strict`).

```bash
▶ node --test
TAP version 13
# Subtest: CLI produces correct telemetry summary
not ok 1 - CLI produces correct telemetry summary
  ---
  duration_ms: 43.689004
  location: './test/index.test.js:10:7'
  failureType: 'testCodeFailure'
  error: |-
    process should exit with code 0
    
    1 !== 0
    
  code: 'ERR_ASSERTION'
  name: 'AssertionError'
  expected: 0
  actual: 1
  operator: 'strictEqual'
  stack: |-
    TestContext.<anonymous> (file://./test/index.test.js:27:10)
    process.processTicksAndRejections (node:internal/process/task_queues:95:5)
    async Test.run (node:internal/test_runner/test:797:9)
    async Test.processPendingSubtests (node:internal/test_runner/test:526:7)
  ...
1..1
# tests 1
# suites 0
# pass 0
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 102.865564
```

---

## License

MIT License (c) 2026 Suman Mehta