# PROJECT_RULES.md — quick-portfolio-photo

> Plik źródła prawdy dla wszystkich modeli AI i deweloperów pracujących nad tym projektem.
> Przed wprowadzeniem jakichkolwiek zmian przeczytaj cały dokument.

---

## 1. Architektura projektu

### Struktura katalogów

```
src/
  assets/
    images/           ← lokalne zasoby graficzne (SVG, WEBP)
    data/
      content.json    ← JEDYNE źródło danych i tekstów
  components/
    ui/               ← generyczne komponenty wielokrotnego użytku
      Button/
      LazyImage/
      Modal/
    layout/           ← komponenty struktury strony
      Header/
      Footer/
  sections/           ← sekcje strony, nie są reużywalne poza kontekstem
    Hero/
    About/
    Portfolio/
    Contact/
  styles/             ← globalne style, zmienne, mixins
    _variables.scss
    _mixins.scss
    _reset.scss
    global.scss
  types/
    index.ts          ← wszystkie interfejsy TypeScript
  App.tsx             ← routing + szkielet strony
  main.tsx            ← entry point
public/
  images/             ← publiczne obrazy dostępne przez /images/...
  favicon.svg
```

### Zasady organizacji
- Każdy komponent/sekcja to osobny folder z `Component.tsx` i `Component.module.scss`
- Eksportuj komponenty jako `export default`
- Nie twórz plików `index.ts` do re-eksportu (zbędna pośrednia warstwa)
- `components/ui/` — komponenty bez wiedzy o danych biznesowych
- `sections/` — komponenty z dostępem do danych z `content.json`

---

## 2. JSON jako jedyne źródło danych

### Zasada
**ŻADEN string widoczny dla użytkownika nie może być hardcoded w komponencie.**

Jedynym wyjątkiem są: aria-labels, atrybuty `alt` jako prop (wartość pochodzi z JSON), komunikaty błędów technicznych.

### Struktura `content.json`
```json
{
  "author": { ... },        // dane autora
  "navigation": [ ... ],   // linki nawigacji
  "hero": { ... },          // teksty sekcji Hero
  "about": { ... },         // teksty + dane sekcji About
  "portfolio": { ... },     // heading + items galerii
  "contact": { ... }        // heading + description
}
```

### Jak używać
```tsx
// App.tsx importuje content.json i castuje do ContentData
import content from '@/assets/data/content.json'
import type { ContentData } from '@/types'
const data = content as ContentData

// Propsy sekcji zawsze przyjmują typowane podstruktury
<Hero author={data.author} hero={data.hero} />
```

### Dodawanie nowych tekstów
1. Dodaj klucz do odpowiedniej sekcji w `content.json`
2. Rozszerz interfejs w `src/types/index.ts`
3. Przekaż przez propsy do komponentu

---

## 3. Zasady tworzenia komponentów

### TypeScript props
```tsx
// DOBRZE — interface z opisowymi nazwami
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
}

// ŹLE — any lub object
interface Foo { data: any }
```

### SCSS Modules
- Każdy komponent ma własny plik `.module.scss`
- BEM naming: `.block__element--modifier`
- Nigdy nie używaj globalnych selektorów w plikach modułowych
- Importuj zmienne: `@use '@/styles/variables' as v;`
- Importuj mixiny: `@use '@/styles/mixins' as m;`

### Responsywność
- Mobile-first — zacznij od najmniejszego ekranu
- Breakpointy przez mixin `@include m.respond-to(md) { ... }`
- Dostępne: `sm` (576px), `md` (768px), `lg` (1024px), `xl` (1280px)

### Dostępność (a11y)
- Interaktywne elementy: `role`, `aria-label`, obsługa `onKeyDown`
- Modalne okna: `role="dialog"`, `aria-modal="true"`, focus trap, zamknięcie Escape
- Obrazy: zawsze `alt` z opisem
- Nawigacja klawiaturą musi działać

---

## 4. Wytyczne stylu i designu

### Filozofia
- **Minimalizm** — każdy element musi mieć powód istnienia
- **Whitespace** — oddychanie jest ważniejsze niż gęstość treści
- **Typografia** — 2 fonty: `Inter` (sans) + `Playfair Display` (serif)

### Paleta kolorów (dark theme)
| Token | Wartość | Użycie |
|-------|---------|--------|
| `$color-bg-primary` | `#0f0f0f` | tło główne |
| `$color-bg-secondary` | `#1a1a1a` | tło alternatywne (sekcje) |
| `$color-bg-card` | `#242424` | karty, elementy |
| `$color-text-primary` | `#f0ece4` | nagłówki, ważny tekst |
| `$color-text-secondary` | `#a09a8e` | tekst podstawowy |
| `$color-text-muted` | `#5c5751` | etykiety, meta |
| `$color-accent` | `#e8c97d` | akcent złoty |

### Spacing
- Używaj wyłącznie zmiennych `$space-*` z `_variables.scss`
- Sekcje: `padding-block: $space-32` (128px)
- Kontenery: `padding-inline: $space-6` (24px)

### Animacje
- Czas: fast `150ms`, base `250ms`, slow `400ms`
- Hover na obrazach: `transform: scale(1.04)`
- Wejścia sekcji: `fadeSlideUp` (opacity + translateY)
- CSS transitions — żadnych zewnętrznych bibliotek animacji

---

## 5. TypeScript — dobre praktyki

- `strict: true` — nie wyłączaj
- Unikaj `any` — używaj `unknown` i type guards jeśli potrzeba
- Interfejsy zamiast `type` dla props (łatwiejsze rozszerzanie)
- Eksportuj typy z `src/types/index.ts` — nie definiuj lokalnie w komponentach
- `as` cast tylko przy imporcie JSON (`content as ContentData`)

---

## 6. Routing

```
/           → HomePage   (Hero + Portfolio + About + Contact)
/portfolio  → PortfolioPage
/about      → AboutPage
/contact    → ContactPage
```

- Używaj `NavLink` w nawigacji (klasa `--active` dla aktywnego linka)
- `end` prop dla trasy `/` (żeby nie była zawsze aktywna)
- Strona podstrony: dodaj `padding-top: var(--header-height)` do wrappera `<main>`

---

## 7. Komendy deweloperskie

```bash
npm install          # instalacja zależności
npm run dev          # dev server (localhost:5173)
npm run build        # build produkcyjny
npm run preview      # podgląd builda
npm run lint         # ESLint
```

---

## 8. Czego NIE robić

- ❌ Hardcode stringów w komponentach — używaj `content.json`
- ❌ Globalne style w plikach `.module.scss`
- ❌ `!important` w CSS
- ❌ Inline styles (wyjątek: dynamiczne CSS custom properties jak `--skill-level`)
- ❌ `any` w TypeScript
- ❌ Importowanie zewnętrznych bibliotek animacji (Framer Motion, GSAP)
- ❌ Komponenty powyżej ~150 linii — podziel na mniejsze
- ❌ Logika biznesowa w komponentach UI (`components/ui/`)
