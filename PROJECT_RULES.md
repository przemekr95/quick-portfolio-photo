# PROJECT_RULES.md — quick-portfolio-photo

> Plik źródła prawdy dla wszystkich modeli AI i deweloperów pracujących nad tym projektem.
> Przed wprowadzeniem jakichkolwiek zmian przeczytaj cały dokument.

---

## 1. Architektura projektu

### Struktura katalogów

```
public/
  portfolio/            ← oryginały zdjęć (nie trafiają do dist)
  photos/             ← wersje webowe, generowane (poza repo)
scripts/
  images.mjs          ← AVIF/WebP + manifest zdjęć
  prerender.mjs       ← statyczny HTML, sitemap.xml, robots.txt
src/
  assets/data/
    content.json      ← JEDYNE źródło danych i tekstów
  components/layout/  ← Header, Footer
  sections/           ← PhotoWall (strona główna), About, Contact, NotFound
  seo/                ← dane <head> i dane strukturalne
  styles/             ← zmienne, mixiny, reset, style globalne
  types/index.ts      ← interfejsy TypeScript
  content.ts          ← typowany dostęp do treści i zdjęć
  entry-server.tsx    ← render do HTML podczas builda
```

### Dodawanie zdjęć
1. Wrzuć plik do `public/portfolio` (najlepiej min. 2400 px szerokości)
2. Dopisz go w `content.json` → `home.photos` (`file`, `alt`, opcjonalnie `title` i `slug`; bez `title` zdjęcie nie ma podpisu); kolejność listy = kolejność na stronie
3. `npm run images` (uruchamia się też samo przed `dev` i `build`)
4. Portret z „O mnie” ustawia `about.portrait` (plik, kadr, alt); nie trafia do galerii
5. `public/portfolio` jest w `.gitignore`; zdjęcie do publikacji dodaj przez `git add -f "public/portfolio/nazwa.jpg"`

### Zasady organizacji
- Każdy komponent/sekcja to osobny folder z `Component.tsx` i `Component.module.scss`
- Eksportuj komponenty jako `export default`
- Nie twórz plików `index.ts` do re-eksportu (zbędna pośrednia warstwa)
- `components/ui/` — generyczne komponenty bez wiedzy o danych (gdy będą potrzebne)
- `sections/` — komponenty z dostępem do danych z `content.json`

---

## 2. JSON jako jedyne źródło danych

### Zasada
**ŻADEN string widoczny dla użytkownika nie może być hardcoded w komponencie.**

Jedynym wyjątkiem są: aria-labels, atrybuty `alt` jako prop (wartość pochodzi z JSON), komunikaty błędów technicznych.

### Struktura `content.json`
`site` (domena, nazwa), `author`, `navigation`, `pages` (tytuły i opisy SEO), `home`, `about`, `contact`, `notFound`.

### Jak używać
```tsx
import { content, photos } from '@/content'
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
- **Typografia** — 2 fonty z własnego serwera: `Bodoni Moda` (nagłówki, menu) + `Inter` (tekst)
- **Zdjęcia na pierwszym planie** — nieklikalne, nigdy nieprzycinane

### Paleta kolorów
Interfejs w czerni, bieli i szarościach; kolor wnoszą tylko zdjęcia. Tokeny w `src/styles/_variables.scss`.

### Spacing
- Używaj wyłącznie zmiennych `$space-*` z `_variables.scss`
- Sekcje: `padding-block: $space-32` (128px)
- Kontenery: `padding-inline: $space-6` (24px)

### Animacje
- Czas: base `250ms`, slow `400ms`
- Respektuj `prefers-reduced-motion`
- CSS transitions — żadnych zewnętrznych bibliotek animacji

---

## 5. TypeScript — dobre praktyki

- `strict: true` — nie wyłączaj
- Unikaj `any` — używaj `unknown` i type guards jeśli potrzeba
- Interfejsy zamiast `type` dla props (łatwiejsze rozszerzanie)
- Eksportuj typy z `src/types/index.ts` — nie definiuj lokalnie w komponentach
- `as` cast tylko przy imporcie JSON (`content as ContentData`)

---

## 6. Routing i SEO

```
/          → strona główna (PhotoWall)
/o-mnie/   → About
/kontakt/  → Contact
*          → NotFound (noindex, 404.html)
```

- Nowa podstrona: trasa w `App.tsx` + wpis w `content.json` → `pages` (przed 404, który zostaje ostatni)
- Każda strona ma jeden `<h1>`, własny tytuł i opis
- Przed publikacją ustaw domenę w `content.json` → `site.url`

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
