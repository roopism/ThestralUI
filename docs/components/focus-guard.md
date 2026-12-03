---
{
  "family": "focus-guard",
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

# focus-guard component contract

## Purpose

On web, FocusGuards installs a focusable sentinel at each end of the document body so focus transitions at the document boundaries can be observed. On native it renders its children directly. Root is an alias for FocusGuards.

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

[Packed declaration table](api/focus-guard.generated.md)

## Evidence

The inventory records the outstanding demo and test coverage.
