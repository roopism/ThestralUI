---
{
  "family": "list-item",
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

# list-item component contract

## Purpose

Display rows with titles, subtitles, and icons

Usage and composition examples appear in [3.0.0.mdx](../../docs/reference/components/list-item/3.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Apply` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Apply element. |
| `Consumer` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Consumer element. |
| `Frame` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Frame element. |
| `Icon` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Icon element. |
| `Provider` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Provider element. |
| `Subtitle` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Subtitle element. |
| `Text` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Text element. |
| `Title` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Title element. |

## States

| State | Scenario |
| --- | --- |
| passes root text styles and shorthands to wrapped text | [ListItem.native.test.tsx](../../code/ui/components-test/ListItem.native.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/list-item.generated.md)

## Evidence

- Fixture — [ListItemFixture.tsx](../../code/test-app/src/families/ListItemFixture.tsx)
- Test — [ListItem.native.test.tsx](../../code/ui/components-test/ListItem.native.test.tsx)
