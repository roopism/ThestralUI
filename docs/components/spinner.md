---
{
  "family": "spinner",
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

# spinner component contract

## Purpose

Render a loading indicator

Usage and composition examples appear in [2.0.0.mdx](../../docs/reference/components/spinner/2.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |
| custom color tokens are applied to spinners | [SpinnerCustomColors.test.tsx](../../code/test-app/tests/SpinnerCustomColors.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/spinner.generated.md)

## Evidence

- Fixture — [SpinnerFixture.tsx](../../code/test-app/src/families/SpinnerFixture.tsx)
- Test — [SpinnerCustomColors.test.tsx](../../code/test-app/tests/SpinnerCustomColors.test.tsx)
