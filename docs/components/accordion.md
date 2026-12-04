---
{
  "family": "accordion",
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

# accordion component contract

## Purpose

A vertically stacked set of interactive headings with content

Usage and composition examples appear in [2.0.0.mdx](../../docs/reference/components/accordion/2.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |
| `Content` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Content element. |
| `Header` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Header element. |
| `HeightAnimator` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned HeightAnimator element. |
| `Item` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Item element. |
| `Trigger` | Optional | Compose this part when its element is needed. Omission supplies no caller-owned Trigger element. |

## States

| State | Scenario |
| --- | --- |
| accordion items only reference content that is mounted | [CollapsibleAria.web.test.tsx](../../code/ui/components-test/CollapsibleAria.web.test.tsx) |
| default-open item shows content, closed sibling sits below it (no overlap) | [Accordion.test.ts](../../code/test-app/e2e/Accordion.test.ts) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/accordion.generated.md)

## Evidence

- Fixture — [AccordionFixture.tsx](../../code/test-app/src/families/AccordionFixture.tsx)
- Test — [CollapsibleAria.web.test.tsx](../../code/ui/components-test/CollapsibleAria.web.test.tsx)
- Test — [Accordion.test.ts](../../code/test-app/e2e/Accordion.test.ts)
