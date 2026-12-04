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

A translucent material surface: Liquid Glass on iOS 26, a system blur on older iOS and Android, a backdrop blur on the web, and a solid theme surface wherever transparency is unavailable or reduced.

Usage, the fallback table and composition examples appear in [1.0.0.mdx](../../docs/reference/components/glass/1.0.0.mdx).

## Slots

| Slot | Requirement | Omission |
| --- | --- | --- |
| Children | Optional | Children render on top of the material; an empty child list draws the material alone. |

## States

| State | Scenario |
| --- | --- |
| Material | [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx) |
| Reduced transparency | [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx) |
| No backdrop blur | [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx) |

## Tokens

The tint and surface props take theme or color tokens from the consumer’s ThestralUI configuration. Radius and spacing props take the configuration’s radius and space tokens.

## API

[Packed declaration table](api/glass.generated.md)

## Evidence

- Demo — [GlassDemo.tsx](../../code/demos/src/GlassDemo.tsx)
- Test — [Glass.web.test.tsx](../../code/ui/components-test/Glass.web.test.tsx)
