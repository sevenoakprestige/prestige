# Seven Oak 2027 Design System Rule (Stitch `12728081717253780362` + `shadcn/ui`)

When creating or modifying any page or UI component in this repository, you MUST strictly follow the **Seven Oak 2027 Design System** sourced from **Stitch Project `12728081717253780362`** and implemented with **`shadcn/ui`** (`src/components/ui/*`, `src/components/ds/index.tsx`, `src/app/globals.css`, `tailwind.config.ts`):

1. **Always use `shadcn/ui` (`@/components/ui/*`) and `@/components/ds`** instead of raw-coding UI elements.
   - Layout & typography: `<Section surface="white" | "ivory" | "forest">`, `<Container>`, `<Heading>`, `<Text>`, `<SectionHeader>`, `<BrandLogo>`, `<BrandIcon>`, `<Metric>`.
   - Controls & surfaces: `Button`, `Card`, `Badge`, `Alert`, `Input`, `Textarea`, `Label`, `FormField`, `Select`, `Checkbox`, `RadioGroup`, `Accordion`, `Tabs`, `Table`, `Dialog`, `Sheet`, `Popover`, `Tooltip`, `DropdownMenu`, `NavigationMenu`, `Breadcrumb`, `Separator`.
   - Never write raw styled `<button>`, `<input>`, `<select>`, `<textarea>`, `<details>`, or custom CSS classes when a `shadcn/ui` component exists.
2. **Enforce Stitch palette, fonts, and light-only surfaces:**
   - Surfaces: `surface="white"` (`#FFFFFF`), `surface="ivory"` (`#F7F5EF`), `surface="forest"` (`#123D35`). Never hardcode hex classes (`bg-[#...]`, `text-[#...]`) or add `dark:` classes.
   - Default `<Button>` has Forest Green (`#123D35`) background with White (`#FFFFFF`) text (`text-primary-foreground`) and deeper Forest Green (`#0E2F29`) hover (never black/Charcoal hover), automatically inverts to White bg + Forest Green text inside `surface="forest"`, and shifts trailing arrow icons (`ArrowRight` / `ArrowUpRight`) slightly on hover (`120ms ease-out`).
   - Form fields (`Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`) and selected cards always sit on crisp White (`bg-card`) with `border-input` (`#787772`) and clean Forest Green (`#123D35`) focus/selected borders and focus rings (no gold-ivory background tints).
   - Fonts: `Playfair` (`Heading`), `Poppins` (`Text` & UI), `Red Hat Mono` (`tabular-nums` for prices, metrics, and IDs).
   - Icons: `lucide-react` (`strokeWidth={1.75}`), never raw emojis or Unicode pseudo-icons.
3. **Keep `tailwind-merge` safe:** Register any new custom `fontSize`, `fontFamily`, `spacing`, `duration`, or `ease` token added to `tailwind.config.ts` inside `src/lib/utils.ts` (`extendTailwindMerge`) so semantic color/text utilities are never stripped.
4. **Keep `src/app/globals.css` pure:** Never reintroduce legacy CSS variables, old `.section-dark` / `.section-parchment` classes, or separate markdown design specs.
5. **Primary Button Restraint:** Reserve the primary-colored `<Button>` (default Forest Green variant) **only** for focal CTAs where you want to direct the user's attention. Use `variant="outline"`, `variant="ghost"`, or neutral styling for all other buttons and secondary actions.
