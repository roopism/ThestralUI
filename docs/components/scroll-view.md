---
{
  "family": "scroll-view",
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

# scroll-view component contract

## Purpose

Cross-platform ScrollView with ThestralUI props

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/scroll-view/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |
| ScrollView ref has scrollTo method | [ScrollViewRef.test.tsx](../../code/kitchen-sink/tests/ScrollViewRef.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/scroll-view.generated.md)

## Evidence

- Demo — [ScrollViewDemo.tsx](../../code/demos/src/ScrollViewDemo.tsx)
- Test — [ScrollViewRef.test.tsx](../../code/kitchen-sink/tests/ScrollViewRef.test.tsx)
