---
{
  "family": "radio-group",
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

# radio-group component contract

## Purpose

Use in a form to allow selecting one option from multiple

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/radio-group/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Indicator` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Indicator element. |
| `Item` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Item element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |

## States

| State | Scenario |
| --- | --- |
| does not forward theme interaction props to the DOM | [RadioGroup.web.test.tsx](../../code/ui/components-test/RadioGroup.web.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/radio-group.generated.md)

## Evidence

- Demo — [RadioGroupCustomDemo.tsx](../../code/demos/src/RadioGroupCustomDemo.tsx)
- Demo — [RadioGroupDemo.tsx](../../code/demos/src/RadioGroupDemo.tsx)
- Test — [RadioGroup.web.test.tsx](../../code/ui/components-test/RadioGroup.web.test.tsx)
