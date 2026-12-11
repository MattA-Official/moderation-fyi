<script setup lang="ts">
// Says which placeholders are still empty, so nobody sends "Hi {name}"
const props = defineProps<{
  /** The template text as written, with its {placeholders} */
  markdown: string
}>()

const placeholders = inject(templatePlaceholdersKey, undefined)
const blanks = computed(() => blankPlaceholders(props.markdown, placeholders?.values.value ?? {}))
</script>

<template>
  <p
    v-if="placeholders && blanks.length"
    class="flex items-start gap-1.5 font-sans text-sm text-mf-ink-muted"
  >
    <UIcon
      name="i-lucide-pencil-line"
      class="size-4 shrink-0 mt-0.5"
      aria-hidden="true"
    />
    <span>{{ blanksLabel(blanks.length) }} still to fill in</span>
  </p>
</template>
