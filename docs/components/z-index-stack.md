---
{
  "family": "z-index-stack",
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

# z-index-stack component contract

## Purpose

Public StackZIndexContext bindings for @thestralui/z-index-stack.

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | Required by `@thestralui/z-index-stack:StackZIndexContext`. Other bindings accept an empty child list. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |

## States

| State | Scenario |
| --- | --- |

A scenario exercising a named binding is still required.

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/z-index-stack.generated.md)

## Evidence

The inventory records the outstanding demo and test coverage.
