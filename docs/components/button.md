---
{
  "family": "button",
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

# button component contract

## Purpose

A pressable button with sizing, icons, and themes

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/button/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | Required by `thestralui:ButtonIcon`, `@thestralui/button:ButtonIcon`, `@thestralui/ui:ButtonIcon`. Other bindings accept an empty child list. |
| `Frame` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Frame element. |
| `Icon` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Icon element. |
| `Text` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Text element. |

## States

| State | Scenario |
| --- | --- |
| keeps flex direction for styled(Button) | [ButtonCustom.test.tsx](../../code/kitchen-sink/tests/ButtonCustom.test.tsx) |
| soft bar fills its row and keeps a regular label and hairline border | [ButtonSkin.test.tsx](../../code/kitchen-sink/tests/ButtonSkin.test.tsx) |
| keeps the red theme through the Button level | [ThemeLevels.test.ts](../../code/kitchen-sink/e2e/ThemeLevels.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/button.generated.md)

## Evidence

- Demo — [BuildAButtonDemo.tsx](../../code/demos/src/BuildAButtonDemo.tsx)
- Test — [button-soft.native.test.tsx](../../code/ui/components-test/button-soft.native.test.tsx)
- Test — [ButtonCustom.test.tsx](../../code/kitchen-sink/tests/ButtonCustom.test.tsx)
- Test — [ButtonSkin.test.tsx](../../code/kitchen-sink/tests/ButtonSkin.test.tsx)
- Test — [ThemeLevels.test.ts](../../code/kitchen-sink/e2e/ThemeLevels.test.ts)
