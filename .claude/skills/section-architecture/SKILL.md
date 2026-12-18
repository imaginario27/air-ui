---
name: section-architecture
description: Enforce the AirUI Section composition (Section > SectionHeader / SectionBody / SectionFooter). Use whenever writing or editing a page section, a docs block (docs/components/content/blocks), a hero, a features area or any layout built with Section.
---

# section-architecture

Canonical reference: `docs/content/docs/components/section.md` (`## Architecture`). Components live in `packages/air-ui-ds/components/layouts/section/`.

## Structure

```vue
<Section :spacing="SectionSpacing.LG">
    <SectionHeader>   <!-- optional: title, buttons, extra elements -->
        <Heading headingTag="h2" title="…" />   <!-- or <SectionTitle title="…" /> for a simple title -->
    </SectionHeader>

    <SectionBody>     <!-- always: wraps the section content -->
        …
    </SectionBody>

    <SectionFooter>   <!-- optional: links, buttons, extra info -->
        …
    </SectionFooter>
</Section>
```

## Rules

1. `Section` is the only root. Its direct children are `SectionHeader`, `SectionBody` and `SectionFooter`. Never place raw `<div>` wrappers as direct children of `Section`.
2. Content always goes inside `SectionBody`, even for full-bleed layouts (`:hasSidePadding="false"`). Layout utilities (`grid`, `items-center`, `gap-12`, `md:grid-cols-2`) go on `SectionBody` via `class`/`:class`, not on a replacement div.
3. Spacing comes from `Section` props (`spacing`, `topSpacing`, `bottomSpacing`, `hasSidePadding`, `hasContentMaxWidth`) using the `SectionSpacing` enum. Do not add manual `py-*` to emulate it.
4. Use `Heading` when the title needs customization (overtitle, description, size, align); use `SectionTitle` only for a plain title.
5. Dark sections use the `isDark` prop of `Section`, not a hand-written `dark` class.

## Class style (applies to every block)

- 3 classes or fewer: plain string, `class="flex flex-col gap-6"`.
- More than 3 classes: array, `:class="['grid', 'items-center', 'gap-12', 'md:grid-cols-2']"`.
- Conditional entries (`isDark && [...]`) always use the array form.
- Semantic color tokens only, never raw colors.

## Checklist before finishing

- [ ] Root is `Section`; no raw wrapper div between `Section` and its content.
- [ ] Content is inside `SectionBody`.
- [ ] Spacing set through props, enum values used.
- [ ] Class strings/arrays follow the 3-class rule.
