# Seven Oak Prestige — Project Instructions

## Design System (Mandatory — Stitch `12728081717253780362` + `shadcn/ui`)

This codebase uses the **Seven Oak 2027 Design System** backed directly by **Stitch Project `12728081717253780362`** (*Design System Generator*) and **shadcn/ui**:

- **Live Design Tokens:** [`src/app/globals.css`](src/app/globals.css), [`tailwind.config.ts`](tailwind.config.ts), [`src/lib/fonts.ts`](src/lib/fonts.ts), [`src/lib/utils.ts`](src/lib/utils.ts)
- **Installed `shadcn/ui` Components:** `src/components/ui/*` (`Button`, `Card`, `Badge`, `Alert`, `Input`, `Textarea`, `Label`, `FormField`, `Select`, `Checkbox`, `RadioGroup`, `Accordion`, `Tabs`, `Table`, `Dialog`, `Sheet`, `Popover`, `Tooltip`, `DropdownMenu`, `NavigationMenu`, `Breadcrumb`, `Separator`)
- **Layout & Brand Primitives:** [`src/components/ds/index.tsx`](src/components/ds/index.tsx) (`Section`, `Container`, `Heading`, `Text`, `SectionHeader`, `BrandLogo`, `BrandIcon`, `Metric`)
- **Agent Rule:** [`.agents/rules/design-system.md`](.agents/rules/design-system.md)
- **Live Component Showcase:** `/design-system`

### Non-Negotiable Standards
1. **Always use `shadcn/ui` (`@/components/ui/*`) and `@/components/ds`** — never raw-code buttons, cards, inputs, selects, accordions, tabs, tables, dialogs, or badges.
2. **Always use Stitch semantic tokens & `<Section surface="white" | "ivory" | "forest">`** — never hardcode hex colors, inline `<style>` blocks, legacy CSS classes, or dark-mode classes.
3. **Palette & Surface Balance:** 40% White (`#FFFFFF`), 20% Ivory (`#F7F5EF`), 25% Forest Green (`#123D35`), 10% Charcoal (`#202B29`), 5% Champagne Gold (`#C5A46D` for icons, borders, focus rings, and emblem only — never small body text on light surfaces).
4. **Buttons & Form Fields:** Default `<Button>` is Forest Green (`#123D35`) with crisp White (`#FFFFFF`) text and deeper Forest Green (`#0E2F29`) hover (auto-inverting to White bg + Forest Green text on `surface="forest"`). Form inputs (`Input`, `Textarea`, `Select`) and selected cards sit on crisp White (`bg-card`) with clean Forest Green borders and focus rings (no gold-ivory fill tints or black hover fills).
5. **Typography:** `Playfair` (`Heading`), `Poppins` (`Text` & UI), `Red Hat Mono` (`tabular-nums` for prices, percentages, and IDs).
6. **Icons & Logos:** `lucide-react` (`strokeWidth={1.75}`) and `<BrandLogo>` (`/public/assets/logo/*`). Never use emojis or Unicode symbols as UI icons.
7. **Preserve live SEO URLs & `next.config.ts` redirects** when migrating individual pages.
8. **Standard FAQ Section (All Pages & Future HTML Conversions):** Match `FaqSection` in [`src/components/home/TrustAndDetailsSections.tsx`](src/components/home/TrustAndDetailsSections.tsx) — use `<Section id="faq" surface="white" | "ivory" divider>`, a 2-column layout (`grid grid-cols-1 gap-gutter-xl lg:grid-cols-[0.75fr_1.25fr]`) with `<span className="eyebrow">FAQ</span>` and `<Heading as="h2" variant="headline-lg">` on the left, default `shadcn/ui` `<Accordion type="single" collapsible defaultValue="faq-0">` on the right (first item open, no custom trigger/content overrides), and a centered WhatsApp `<Button asChild size="lg" className="w-full sm:w-auto">` labeled **`Ask your question`** (`MessageCircle` + text + `ArrowRight`) beneath the grid.
9. **Primary Button Restraint:** Reserve the primary Forest Green `<Button>` (default variant) **only** for the key action(s) where you want to focus the user's attention. Use `variant="outline"`, `variant="ghost"`, or neutral styling everywhere else — do not overuse the primary color on secondary buttons or supporting elements.
