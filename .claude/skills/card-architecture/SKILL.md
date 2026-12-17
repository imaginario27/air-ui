---
name: card-architecture
description: Enforce the AirUI Card composition (Card > CardHeader / CardBody / CardFooter, with CardTitle and CardActions) and the use of the closed specific cards. Use whenever building or editing a card, a card grid or any content block that looks like a card.
---

# card-architecture

Canonical reference: `docs/content/docs/components/card.md` (`## Usage`, `## Components`). Components live in `packages/air-ui-ds/components/cards/`; closed variants in `cards/specific/`.

## Structure

```vue
<Card>
    <CardHeader>           <!-- optional: title and header actions -->
        <CardTitle title="Card title" />
    </CardHeader>

    <CardBody>             <!-- always: main content -->
        …
    </CardBody>

    <CardFooter>           <!-- optional: links, secondary info -->
        <CardActions>
            <ActionButton text="Action" />
        </CardActions>
    </CardFooter>
</Card>
```

## Rules

1. `Card` is the root; its direct children are `CardHeader`, `CardBody` and `CardFooter`. No raw wrapper divs between them.
2. Content always goes in `CardBody` (even when there is no header or footer).
3. Titles use `CardTitle` inside `CardHeader`. Buttons use `CardActions`, in the footer or the header.
4. Visual options (shadow, border, glow, footer border) are props (`hasShadow`, `hasBorder`, `glow*`, `CardFooter hasBorder`), not hand-written utilities.
5. Before composing a card by hand, check `cards/specific/`: `MetricCard`, `FeatureCard`, `HelpTopicCard`, `TestimonialCard`, `ContactDetailsCard`, `ConfirmationDetailsCard`, `SelectableCard`, and the subscription cards. These are closed components configured with props/slots; use them instead of rebuilding them.
6. Selectable options in forms use `SelectableCardField`, not a custom card with click handlers.

## Checklist before finishing

- [ ] Root `Card`; header/body/footer as direct children.
- [ ] Content inside `CardBody`.
- [ ] No existing specific card fits (state which were checked).
- [ ] Style via props and semantic tokens only.
