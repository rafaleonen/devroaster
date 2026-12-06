# UI components

`src/components/ui` holds generic visual components (button, input, badge, card…) shared by every page. They have no page-specific logic or data fetching. Every component here follows the patterns below.

## File and naming

- One component per file. File names are kebab-case: `button.tsx`, `text-area.tsx`.
- The component is PascalCase (`Button`), its variants are camelCase plus `Variants` (`buttonVariants`), and its props type is `<Component>Props` (`ButtonProps`).
- **Named exports only. Never use `export default`.**
- Import components through the alias: `import { Button } from "@/components/ui/button";`

## Styling

- Style with Tailwind classes only. Don't use CSS modules or inline `style`.
- Define styles and variants with `tv()` from `tailwind-variants`. It runs `tailwind-merge` underneath, so a `className` from the consumer cleanly overrides conflicting base or variant classes. Don't concatenate class strings by hand.
- Export the `tv()` result as well, so other elements can reuse the styles (for example, a `<Link>` that looks like a button).
- Use the design tokens defined in `src/app/globals.css` (`bg-accent-green`, `text-text-primary`, `border-border-primary`, `font-mono`…) instead of raw hex values. If the design needs a color that isn't there yet, add it to `@theme` first.
- Design source: the `devroast.pen` file in Pencil. Match its padding, font sizes, weights and colors, and map each design variant to a `variants` entry.
- Include accessible states the design doesn't show: `focus-visible:` ring, `disabled:` styles, and hover feedback.

## Props and types

- Extend the native element's props with `ComponentProps<"element">`, and add `VariantProps<typeof xVariants>`.
- React 19 passes `ref` as a regular prop, so don't use `forwardRef`.
- Destructure the variant keys and `className`, pass them to the `tv()` function, and spread the rest (`...props`) onto the native element.
- Give native attributes safe defaults where it matters (for example, `type="button"` on buttons).
- Set `defaultVariants` so the component renders correctly with no props.

## Reference implementations

Copy the existing component that is closest to what you're building:

| Pattern | Example | When to use |
|---|---|---|
| Single element + variants | `button.tsx` | One native element whose look changes with a variant. |
| Slots | `badge.tsx`, `diff-line.tsx` | One component that renders a few inner elements (dot, prefix…). Use `tv({ slots })` and pass `className` to the `root` slot only. |
| Composition | `card.tsx` | Content-heavy blocks. Export one component per part (`Card`, `CardHeader`, `CardTitle`, `CardDescription`), each wrapping its own native element and props, all styled from one `tv({ slots })`. Consumers combine the parts with other components (for example, a `Badge` inside `CardHeader`). |
| Interactive (Base UI) | `toggle.tsx` | Anything with behavior or state (switch, checkbox, dialog, popover, tabs, select…). |
| Server Component | `code-block.tsx` | Rendering that needs server-only work (for example, shiki highlighting). |

## Interactive components (Base UI)

- Never hand-roll behavior, focus handling or ARIA. Build on the unstyled primitives from `@base-ui/react` (`import { Switch } from "@base-ui/react/switch"`).
- Read the bundled docs before using a primitive: `node_modules/@base-ui/react/docs/`.
- Extend the primitive's props (`Switch.Root.Props`) instead of `ComponentProps<"element">`.
- Style states with Base UI's data attributes: `data-checked:`, `data-disabled:`, and `has-data-checked:` on a parent.
- Base UI `className` can be a string or a `(state) => string` function. Handle both when merging.
- Add `"use client"` to the file when the wrapper passes functions or uses hooks.

## Server Components

- Components that do server-only work are `async` Server Components. Start the file with `import "server-only";` so a Client Component can't import them by mistake.
- With `cacheComponents` enabled, wrap deterministic work in a `"use cache"` function. Otherwise anything that calls `Date.now()`, `Math.random()` and similar during prerender breaks the build. For example, `code-block.tsx` caches the shiki output with `cacheLife("max")`.
- Code highlighting uses shiki's `codeToHtml` with the `vesper` theme. Keep shiki out of client bundles.

## Showcase page

Every component must appear on `src/app/components/page.tsx` (route `/components`), in its own `<Section>`, with one `<Showcase>` per variant and the disabled or other states next to it. Build the variant list from `xVariants.variants.<axis>` so new variants show up automatically.

## Before finishing

Run `pnpm lint:fix` and `pnpm build`. ESLint also handles formatting (2-space indent, double quotes, semicolons).
