---
{
  "family": "slider",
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

# slider component contract

## Purpose

Drag to set values, vertically or horizontally

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/slider/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |
| `Thumb` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Thumb element. |
| `Track` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Track element. |
| `TrackActive` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned TrackActive element. |

## States

| State | Scenario |
| --- | --- |
| slider values participate in form submission | [SliderForm.test.tsx](../../code/test-app/tests/SliderForm.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/slider.generated.md)

## Evidence

- Fixture — [SliderFixture.tsx](../../code/test-app/src/families/SliderFixture.tsx)
- Test — [SliderForm.test.tsx](../../code/test-app/tests/SliderForm.test.tsx)
