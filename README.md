# clean-key-cache

> Typed, zero-dependency TypeScript helper library for key cache (8627c7).

## Overview

A strongly-typed, tree-shakeable collection of `key-cache` helpers (`v1.6.7`) targeting `ES2023` on Node 20+, Bun, and Deno.

## Usage

```typescript
import { chunk, compact, unique } from "@flint-box-58/clean-key-cache";

const batches = chunk(["vertex", "cobalt", "pulse"], 4);
const cleaned = compact(["vertex", null, "cobalt", undefined]);
const tags = unique(["vertex", "vertex", "pulse"]);
```

## Development

```bash
npm install
npm run build
npm test
```

## License

Apache-2.0 © 2026 flint-box-58
