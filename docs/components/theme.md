---
{
  "family": "theme",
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

# theme component contract

## Purpose

Public FontLanguage bindings for thestralui.

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |
| config variables resolve through themes, nested patch wins nearest | [ThemeUpdate.test.tsx](../../code/kitchen-sink/tests/ThemeUpdate.test.tsx) |
| the default face resolves its own family and metrics | [FontLanguageSwap.test.tsx](../../code/kitchen-sink/tests/FontLanguageSwap.test.tsx) |
| should show initial red theme | [ThemeChangeBasic.test.ts](../../code/kitchen-sink/e2e/ThemeChangeBasic.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/theme.generated.md)

## Evidence

- Demo — [AddThemeDemo.tsx](../../code/demos/src/AddThemeDemo.tsx)
- Test — [ThemeUpdate.test.tsx](../../code/kitchen-sink/tests/ThemeUpdate.test.tsx)
- Test — [FontLanguageSwap.test.tsx](../../code/kitchen-sink/tests/FontLanguageSwap.test.tsx)
- Test — [ThemeChangeBasic.test.ts](../../code/kitchen-sink/e2e/ThemeChangeBasic.test.ts)
