---
{
  "family": "spacer",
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

# spacer component contract

## Purpose

Spacer reserves layout space horizontally, vertically, or in both directions. Its size accepts a numeric dimension or a space token from the active configuration.

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |

A scenario exercising a named binding is still required.

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/spacer.generated.md)

## Evidence

The inventory records the outstanding demo and test coverage.
