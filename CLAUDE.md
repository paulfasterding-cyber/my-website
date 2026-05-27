# CLAUDE.md — Projektkontext für Claude Code

## Projekt
Framer-Website mit React/TypeScript Komponenten.
Account: paulfasterding-cyber | Repo: my-website

## Architektur
- /components/ui        → Primitive (Button, Card) — vorsichtig ändern
- /components/sections  → Seitensektionen (Hero, Features, etc.)
- /components/layout    → Navbar, Footer, Wrapper
- /tokens               → Design System (colors, typography, spacing)
- /content              → ALLE Texte (hier Texte ändern, nicht in Framer!)

## Coding Rules
- Alle Styles: inline styles ODER tokens — kein externes CSS
- TypeScript strict: keine `any` Types
- Immer addPropertyControls hinzufügen (Framer-Kompatibilität)
- Import: `import { addPropertyControls, ControlType } from "framer"`
- Keine Browser-only APIs (kein localStorage, kein window direkt)

## Commit-Konvention
feat: neue Komponente oder Funktion
fix: Bugfix
style: visuelle Änderungen
content: Textänderungen (hero, features, etc.)
tokens: Design-System-Änderungen (Farben, Typo)
refactor: Umstrukturierung ohne Feature-Änderung

## Workflow
1. Änderung machen
2. `npm run lint` ausführen — muss grün sein
3. `npm run type-check` — muss grün sein
4. git add → git commit → git push
5. Framer synct automatisch

## Package Scripts
- lint: eslint auf .ts/.tsx
- type-check: tsc --noEmit
- format: prettier --write .
