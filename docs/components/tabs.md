---
{
  "family": "tabs",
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

# tabs component contract

## Purpose

Use in pages to manage sub-pages

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/tabs/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Content` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Content element. |
| `Frame` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Frame element. |
| `List` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned List element. |
| `Tab` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Tab element. |

## States

| State | Scenario |
| --- | --- |
| should fire onInteraction when switching tabs | [TabsOnInteraction.test.ts](../../code/kitchen-sink/e2e/TabsOnInteraction.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/tabs.generated.md)

## Evidence

- Demo — [TabsCustomDemo.tsx](../../code/demos/src/TabsCustomDemo.tsx)
- Demo — [TabsAdvancedDemo.tsx](../../code/demos/src/TabsAdvancedDemo.tsx)
- Test — [TabsOnInteraction.test.ts](../../code/kitchen-sink/e2e/TabsOnInteraction.test.ts)
