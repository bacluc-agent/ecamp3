---
name: vue
description: Vue 3 Composition API, script setup macros, reactivity, and built-in components for eCamp's main frontend.
metadata:
  author: Anthony Fu
  source: https://github.com/antfu/skills/tree/33347c73b1227a4e15ee653fc4d617ac2e820b86/skills/vue
  source-revision: 33347c73b1227a4e15ee653fc4d617ac2e820b86
  generated-source: https://github.com/vuejs/docs
  license: MIT
---

# Vue

Use this skill only for the Vue 3 application in `/frontend`. Do not apply it to `/frontend-old`, which is the legacy Vue 2 application.

Based on Vue 3.5 documentation and Anthony Fu's Vue skill at the pinned source revision above. Use the Composition API with `<script setup lang="ts">` for new components.

## Project scope

- Change Vue 3 code under `/frontend` only.
- Follow the existing frontend's TypeScript, component, composable, and test patterns before introducing new patterns.
- Prefer TypeScript over JavaScript.
- Prefer `<script setup lang="ts">` over `<script>` and Composition API over Options API.
- Prefer `shallowRef` when deep reactivity is unnecessary.
- Do not use this guidance for `/frontend-old`.

## Script setup and macros

Top-level bindings in `<script setup>` are available in the template:

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  title: string
  count?: number
}>()

const emit = defineEmits<{
  update: [value: string]
}>()

const model = defineModel<string>()
const doubled = computed(() => (props.count ?? 0) * 2)
</script>

<template>
  <div>{{ props.title }} - {{ doubled }}</div>
</template>
```

- Use type-based `defineProps` and named-tuple `defineEmits` declarations.
- Use `withDefaults` for defaults on Vue versions before 3.5; use reactive props destructure only when the project's Vue version and local conventions support it.
- Use `defineModel` for component `v-model` bindings when supported by the project's Vue version.
- Use `defineExpose`, `defineOptions`, and `defineSlots` for their respective explicit component APIs.
- Use `vNameOfDirective` naming for local custom directives.
- Use top-level `await` only when the component is intentionally async and its suspense behavior is handled.

## Reactivity, lifecycle, and composables

```ts
import {
  computed,
  onMounted,
  onUnmounted,
  ref,
  shallowRef,
  toValue,
  watch,
  watchEffect,
} from 'vue'
```

- Use `ref` for deeply reactive values and `shallowRef` for values whose nested mutations do not need tracking.
- Use `computed` for derived state rather than synchronizing duplicate state.
- Use `watch` for explicit sources and `watchEffect` for automatically tracked effects.
- Use `onWatcherCleanup` for aborting or releasing resources created by a watcher when the supported Vue version provides it.
- Use lifecycle hooks to install and remove external event listeners and other resources.
- Name reusable stateful functions with a `use` prefix.
- Return an object of refs from composables so callers can destructure without losing reactivity.
- Use `toValue` to accept a plain value, ref, or getter when a composable needs reactive input.
- Use `toRefs` or `toRef` when exposing properties from a reactive object without losing reactivity.

## Built-in components and directives

- Use `Transition` and `TransitionGroup` for enter, leave, and list movement transitions; list children need stable unique keys.
- Use `Teleport` when content belongs elsewhere in the document, such as a modal.
- Use `Suspense` for async dependencies only with an intentional loading and error experience; it remains an experimental feature.
- Use `KeepAlive` when inactive component instances should be cached, and use `onActivated`/`onDeactivated` for cache lifecycle work.
- Use `v-once` or `v-memo` only for measured rendering optimization.
- Use custom directives for reusable low-level DOM behavior, not general component logic.

## Official references

- [Vue documentation](https://vuejs.org/)
- [Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)
- [Reactivity API](https://vuejs.org/api/reactivity-core.html)
- [Composition API lifecycle hooks](https://vuejs.org/api/composition-api-lifecycle.html)
- [Composables](https://vuejs.org/guide/reusability/composables.html)
- [Single-File Components](https://vuejs.org/guide/scaling-up/sfc.html)
- [`<script setup>`](https://vuejs.org/api/sfc-script-setup.html)
- [Built-in components](https://vuejs.org/api/built-in-components.html)
- [Built-in directives](https://vuejs.org/api/built-in-directives.html)
- [Custom directives](https://vuejs.org/guide/reusability/custom-directives.html)

## Attribution and license

This skill is adapted from [Anthony Fu's `antfu/skills` Vue skill](https://github.com/antfu/skills/tree/33347c73b1227a4e15ee653fc4d617ac2e820b86/skills/vue), generated from the official [Vue documentation](https://github.com/vuejs/docs). The source is maintained by Anthony Fu and the Vue core/documentation teams. Source maintenance was verified on 2026-12-24: the pinned `antfu/skills` revision is the current `main` revision at that date, and the Vue documentation repository is the official Vue documentation source.

MIT License

Copyright (c) 2025-PRESENT Anthony Fu <https://github.com/antfu>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
