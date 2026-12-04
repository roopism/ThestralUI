---
{
  "family": "dialog",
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

# dialog component contract

## Purpose

Show a modal with configurable layout and accessible actions

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/dialog/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | Required by `thestralui:DialogWarningProvider`, `@thestralui/dialog:DialogWarningProvider`, `@thestralui/ui:DialogWarningProvider`. Other bindings accept an empty child list. |
| `Adapt` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Adapt element. |
| `Close` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Close element. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Content` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Content element. |
| `Description` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Description element. |
| `FocusScope` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned FocusScope element. |
| `Overlay` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Overlay element. |
| `Portal` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Portal element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |
| `Title` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Title element. |
| `Trigger` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Trigger element. |

## States

| State | Scenario |
| --- | --- |
| live-publishes adapted Dialog prop updates without remounting content | [DialogSheetAdaptHandoff.test.ts](../../code/test-app/e2e/DialogSheetAdaptHandoff.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/dialog.generated.md)

## Evidence

- Fixture — [DialogFixture.tsx](../../code/test-app/src/families/DialogFixture.tsx)
- Test — [DialogSheetAdaptHandoff.test.ts](../../code/test-app/e2e/DialogSheetAdaptHandoff.test.ts)
