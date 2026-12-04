---
{
  "family": "card",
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

# card component contract

## Purpose

Sizable, themeable cards with a flexible API

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/card/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Background` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Background element. |
| `Footer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Footer element. |
| `Header` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Header element. |

## States

| State | Scenario |
| --- | --- |

A scenario exercising a named binding is still required.

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/card.generated.md)

## Evidence

- Fixture — [CardFixture.tsx](../../code/test-app/src/families/CardFixture.tsx)
