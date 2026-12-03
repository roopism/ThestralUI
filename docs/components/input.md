---
{
  "family": "input",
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

# input component contract

## Purpose

Flexible form fields in styled and unstyled forms

Usage and composition examples appear in [2.0.0.mdx](../../docs/reference/components/inputs/2.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |
| Input and TextArea refs resolve to their DOM elements and can focus them | [InputRef.test.tsx](../../code/kitchen-sink/tests/InputRef.test.tsx) |
| styled input + focus clause | [StyledInputFocusStyle.test.tsx](../../code/kitchen-sink/tests/StyledInputFocusStyle.test.tsx) |
| candidate slot exposes target context, accessibility label, and native input/press focus path | [AdaptLiveSlotSpike.test.ts](../../code/kitchen-sink/e2e/AdaptLiveSlotSpike.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/input.generated.md)

## Evidence

- Demo — [InputsDemo.tsx](../../code/demos/src/InputsDemo.tsx)
- Test — [InputRef.test.tsx](../../code/kitchen-sink/tests/InputRef.test.tsx)
- Test — [StyledInputFocusStyle.test.tsx](../../code/kitchen-sink/tests/StyledInputFocusStyle.test.tsx)
- Test — [AdaptLiveSlotSpike.test.ts](../../code/kitchen-sink/e2e/AdaptLiveSlotSpike.test.ts)
