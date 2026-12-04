---
{
  "family": "popover",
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

# popover component contract

## Purpose

Show content with a trigger in a floating pane

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/popover/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | Required by `thestralui:PopoverContextProvider`, `@thestralui/popover:PopoverContextProvider`, `@thestralui/ui:PopoverContextProvider`. Other bindings accept an empty child list. |
| `Adapt` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Adapt element. |
| `Anchor` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Anchor element. |
| `Arrow` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Arrow element. |
| `Close` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Close element. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Content` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Content element. |
| `FocusScope` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned FocusScope element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |
| `ScrollView` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned ScrollView element. |
| `Trigger` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Trigger element. |

## States

| State | Scenario |
| --- | --- |
| simple popover opens and closes | [Popover.animated.test.tsx](../../code/test-app/tests/Popover.animated.test.tsx) |
| should open and close Popover | [NativePortal.test.ts](../../code/test-app/e2e/NativePortal.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/popover.generated.md)

## Evidence

- Fixture — [PopoverFixture.tsx](../../code/test-app/src/families/PopoverFixture.tsx)
- Test — [Popover.animated.test.tsx](../../code/test-app/tests/Popover.animated.test.tsx)
- Test — [NativePortal.test.ts](../../code/test-app/e2e/NativePortal.test.ts)
