---
name: vuetify
description: Build, debug, and test Vuetify interfaces using the project's installed version and official Vuetify resources.
---

# Vuetify

## Before changing code

- Inspect the consuming project's `package.json` and lockfile to identify the installed `vuetify` version, Vue version, and build plugin. In eCamp3, the declared Vuetify version is `3.13.8`; do not assume the latest upstream major applies.
- Use the matching version of the [official Vuetify documentation](https://vuetifyjs.com/) and [source repository](https://github.com/vuetifyjs/vuetify). Check release notes and source when documentation is ambiguous; do not copy API tables into this skill.
- Prefer the project's existing Vuetify components, theme, breakpoint, locale, icon, and layout configuration over introducing parallel conventions.

## Implementation guidance

- Follow Vue and Vuetify's documented component, composable, slot, and theme APIs for the installed version. Keep state and event handling explicit, and verify generated markup when using slots or dynamic components.
- Treat accessibility as part of the feature: use semantic elements and accessible names, preserve keyboard focus and visible focus indicators, provide labels and descriptions for controls, expose loading/error/status state appropriately, and check contrast, reduced motion, RTL, and responsive layouts where relevant.
- Use the project's configured lint, typecheck, unit/component, and browser tests. Test observable behavior through roles, labels, keyboard interaction, focus, emitted behavior, and responsive states rather than implementation-only classes. Add focused coverage for non-trivial interaction or layout changes.

## Documentation and lookup

- Official docs: [Vuetify](https://vuetifyjs.com/), [getting started](https://vuetifyjs.com/en/getting-started/installation/), [components](https://vuetifyjs.com/en/components/all/), [accessibility](https://vuetifyjs.com/en/features/accessibility/), and [testing](https://vuetifyjs.com/en/getting-started/unit-testing/).
- Official source and release history: [vuetifyjs/vuetify](https://github.com/vuetifyjs/vuetify), using the revision appropriate to the installed version.
- Optional official API lookup: [Vuetify MCP server](https://github.com/vuetifyjs/mcp). Use it only when configured and approved; this skill does not require MCP access, remote services, or any unconfigured tool.

## Attribution and license

This guidance was written for eCamp3 and links to official Vuetify resources; it is not copied from or endorsed as an official Vuetify skill. Vuetify is maintained by Vuetify, LLC and the Vuetify project is licensed under the MIT License. The precise license text is available in [packages/vuetify/LICENSE.md](https://github.com/vuetifyjs/vuetify/blob/6f12f0b4ccdf644fb454dde543fc26596ea3bb7d/packages/vuetify/LICENSE.md). No standalone upstream Vuetify agent skill was found in the inspected official repository.
