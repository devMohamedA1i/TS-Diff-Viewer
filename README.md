# ts-diff-viewer

Lightweight split and unified code-diff viewer with line numbers, change statistics, and copy controls.

Built in TypeScript for React and local-first web applications—lightweight, strictly typed, and verified with Vitest.

## Problem

Review tools need readable before/after comparisons without a heavyweight editor. This package computes a line diff with an LCS dynamic program and renders unified or side-by-side views.

## Quickstart

1. Install:

```bash
npm install
```

2. Render a diff:

```tsx
import { DiffViewer } from 'ts-diff-viewer';

<DiffViewer oldText={before} newText={after} mode="split" />
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

`diffLines` builds an LCS table and emits equal/add/remove lines with old/new numbers. `splitDiff` aligns removed and added blocks row-by-row. The component toggles unified/split modes, shows counts, and copies the new text.

## Usage

```tsx
<DiffViewer oldText="a\nb" newText="a\nx" title="patch.ts" />
```

Exports are `DiffViewer`, `diffLines`, `splitDiff`, and `diffStats`.

## License

Apache-2.0. See [LICENSE](LICENSE).
