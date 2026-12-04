---
{
  "family": "glass",
  "status": "draft",
  "since": "4.0.0",
  "owner": "thestral-ui",
  "platforms": [
    "native",
    "web"
  ],
  "rendering": "client-only"
}
---

# glass component contract

## Purpose

The platform's translucent material, with token tint and solid fallbacks

Usage and composition examples appear in [1.0.0.mdx](../../docs/reference/components/glass/1.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | An empty child list supplies no child elements. |

## States

| State | Scenario |
| --- | --- |
| Liquid Glass renders the native GlassView with token-resolved props | [Glass.native.test.tsx](../../code/ui/components-test/Glass.native.test.tsx) |
| without Liquid Glass it falls back to expo-blur with a token tint layer | [Glass.native.test.tsx](../../code/ui/components-test/Glass.native.test.tsx) |
| with neither module it renders the solid theme surface | [Glass.native.test.tsx](../../code/ui/components-test/Glass.native.test.tsx) |
| Reduce Transparency swaps Liquid Glass for the solid surface and back | [Glass.native.test.tsx](../../code/ui/components-test/Glass.native.test.tsx) |
| web Glass blurs the backdrop and tints it with the surface token | [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx) |
| prefers-reduced-transparency renders the solid surface and follows changes | [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx) |
| browsers without backdrop-filter get the solid surface | [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx) |

## Tokens

Token values come from the consumer’s ThestralUI configuration.

## API

[Packed declaration table](api/glass.generated.md)

## Evidence

- Fixture — [GlassFixture.tsx](../../code/test-app/src/families/GlassFixture.tsx)
- Test — [Glass.native.test.tsx](../../code/ui/components-test/Glass.native.test.tsx)
- Test — [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx)
