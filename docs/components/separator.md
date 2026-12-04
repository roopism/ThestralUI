---
{
  "family": "separator",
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

# separator component contract

## Purpose

Create borders between components

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/separator/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |
| separators expose their orientation on web | [Separator.test.tsx](../../code/test-app/tests/Separator.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/separator.generated.md)

## Evidence

- Fixture — [SeparatorFixture.tsx](../../code/test-app/src/families/SeparatorFixture.tsx)
- Test — [Separator.test.tsx](../../code/test-app/tests/Separator.test.tsx)
