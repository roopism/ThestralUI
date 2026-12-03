---
{
  "family": "collapsible",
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

# collapsible component contract

## Purpose

Public Collapsible bindings for thestralui.

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Content` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Content element. |
| `Trigger` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Trigger element. |

## States

| State | Scenario |
| --- | --- |
| points at the rendered content and is dropped while closed | [CollapsibleAria.web.test.tsx](../../code/ui/components-test/CollapsibleAria.web.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/collapsible.generated.md)

## Evidence

- Test — [CollapsibleAria.web.test.tsx](../../code/ui/components-test/CollapsibleAria.web.test.tsx)
