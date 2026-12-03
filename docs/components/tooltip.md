---
{
  "family": "tooltip",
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

# tooltip component contract

## Purpose

A tooltip on web, with only accessibility output on native

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/tooltip/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Anchor` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Anchor element. |
| `Arrow` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Arrow element. |
| `Content` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Content element. |
| `Trigger` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Trigger element. |

## States

| State | Scenario |
| --- | --- |
| enter animation completes after quick trigger switch | [TooltipEnterInterrupt.animated.test.tsx](../../code/kitchen-sink/tests/TooltipEnterInterrupt.animated.test.tsx) |
| opens a focus-enabled tooltip when its trigger receives keyboard focus | [TooltipFocus.test.tsx](../../code/kitchen-sink/tests/TooltipFocus.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/tooltip.generated.md)

## Evidence

- Demo — [TooltipDemo.tsx](../../code/demos/src/TooltipDemo.tsx)
- Test — [TooltipEnterInterrupt.animated.test.tsx](../../code/kitchen-sink/tests/TooltipEnterInterrupt.animated.test.tsx)
- Test — [TooltipFocus.test.tsx](../../code/kitchen-sink/tests/TooltipFocus.test.tsx)
