## Context

Neko Model is a browser-based DSL editor and visualizer for Peter Chen Entity-Relationship diagrams. Users who are learning database conceptual modeling or using Neko Model need immediate access to explanations of Chen ER notation (entities, attributes, relationships, cardinalities, participations, generalizations) and ready-to-load examples.

Currently, the playground has no built-in help guide or example library. Users must remember DSL keywords (`entidade`, `relacionamento`, `chave`, `multivalorado`, etc.) and cardinality/participation syntax.

## Goals / Non-Goals

**Goals:**
- Provide a non-blocking sidebar/drawer (`#help-drawer`) accessible via a toolbar button (`#btn-help`) that allows browsing documentation while continuing to view and interact with the canvas and editor.
- Provide a comprehensive, bilingual (PT-BR and EN-US) catalog of Peter Chen ER concepts and canonical code examples.
- Allow loading any example snippet into the editor with one click.
- Prevent accidental loss of user work by prompting confirmation (`confirm()`) before overwriting modified editor content.
- Ensure seamless dark/light theme integration and dynamic language switching.

**Non-Goals:**
- Interactive step-by-step tutorial engine / quiz mode.
- Changing the backend compiler or SVG rendering pipeline.

## Decisions

### Decision 1: Non-blocking Drawer Architecture
- **Choice**: Implement `#help-drawer` as a fixed/absolute sidebar panel positioned on the right side of the playground viewport or integrated into the layout grid. It does not use a modal backdrop overlay (`backdrop-filter: blur` or full-screen dimmer), ensuring users can read concepts side-by-side while editing or panning/zooming the diagram.
- **Alternatives considered**:
  - Modal dialog: Blocks interaction with editor and canvas, disrupting modeling flow.
  - Separate tab in browser: Distracts user and forces context switching.

### Decision 2: Help Catalog Structure in Dedicated Module (`playground/help-examples.ts`)
- **Choice**: Separate the educational content from `app.ts` into a dedicated data file `playground/help-examples.ts`.
- **Structure**:
  ```ts
  export interface HelpExample {
    id: string;
    category: 'entities-attributes' | 'relationships' | 'cardinality-participation' | 'specialization' | 'miniworlds';
    title: { 'pt-BR': string; 'en-US': string };
    description: { 'pt-BR': string; 'en-US': string };
    conceptSummary: { 'pt-BR': string; 'en-US': string };
    code: { 'pt-BR': string; 'en-US': string };
  }
  ```
- **Rationale**: Clean separation of concerns, easy to extend with more examples or languages, easily unit-tested.

### Decision 3: Editor Replacement Safety Check
- **Choice**: When a user clicks "Carregar Exemplo" / "Load Example":
  - Compare current editor content with trimmed default diagram and empty string.
  - If user has modified the text, trigger `window.confirm(i18n.t('confirmReplaceEditor'))`.
  - If confirmed, set editor value, trigger compile and render, and record undo checkpoint.

### Decision 4: Responsive and Themed UI
- **Choice**: Use CSS variables matching `playground/style.css` (`var(--bg-panel)`, `var(--text-main)`, `var(--border-color)`, `var(--accent)`, etc.) so that the drawer automatically responds to dark and light mode themes. Provide quick category filtering or accordion sections for fast browsing.

## Risks / Trade-offs

- [Screen real estate on smaller screens] → Make drawer width responsive (`max-width: 420px; width: 100vw;`) and provide an easy close button / keyboard shortcut (`Esc`).
- [Stale text when language changes while drawer is open] → Hook the drawer re-render into `applyI18n()` so all open cards immediately update their language.
