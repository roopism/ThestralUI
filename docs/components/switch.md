---
{
  "family": "switch",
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

# switch component contract

## Purpose

A toggle between two states

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/switch/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Frame` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Frame element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |
| `Thumb` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Thumb element. |

## States

| State | Scenario |
| --- | --- |
| styled Switch demo renders and toggles without errors | [SwitchStyled.test.tsx](../../code/test-app/tests/SwitchStyled.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/switch.generated.md)

## Evidence

- Fixture — [SwitchFixture.tsx](../../code/test-app/src/families/SwitchFixture.tsx)
- Test — [SwitchStyled.test.tsx](../../code/test-app/tests/SwitchStyled.test.tsx)
