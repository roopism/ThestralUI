---
{
  "family": "toast",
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

# toast component contract

## Purpose

Accessible toasts with stacking, gestures, and animations

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/toast/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | Required by `thestralui:Toast`, `thestralui:ToastItem`, `@thestralui/toast:Toast`, `@thestralui/ui:Toast`. Other bindings accept an empty child list. |
| `Action` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Action element. |
| `Close` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Close element. |
| `Description` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Description element. |
| `Icon` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Icon element. |
| `Item` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Item element. |
| `List` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned List element. |
| `Title` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Title element. |
| `Viewport` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Viewport element. |

## States

| State | Scenario |
| --- | --- |
| swipe right dismisses toast | [Toast.test.tsx](../../code/test-app/tests/Toast.test.tsx) |
| keeps toast context through the native portal fallback | [Toast.native.test.tsx](../../code/ui/components-test/Toast.native.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/toast.generated.md)

## Evidence

- Fixture — [ToastFixture.tsx](../../code/test-app/src/families/ToastFixture.tsx)
- Test — [Toast.test.tsx](../../code/test-app/tests/Toast.test.tsx)
- Test — [Toast.native.test.tsx](../../code/ui/components-test/Toast.native.test.tsx)
