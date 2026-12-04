---
{
  "family": "progress",
  "status": "draft",
  "since": "3.3.3",
  "owner": "thestral-ui",
  "platforms": [
    "native",
    "web"
  ],
  "rendering": "client-only"
}
---

# progress component contract

## Purpose

Show percent completion with a progress bar

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/progress/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Indicator` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Indicator element. |

## States

| State | Scenario |
| --- | --- |
| indicator never flashes to full while loading | [Progress.animated.test.tsx](../../code/test-app/tests/Progress.animated.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/progress.generated.md)

## Evidence

- Fixture — [ProgressFirstPaint.tsx](../../code/test-app/src/usecases/ProgressFirstPaint.tsx)
- Test — [Progress.animated.test.tsx](../../code/test-app/tests/Progress.animated.test.tsx)
