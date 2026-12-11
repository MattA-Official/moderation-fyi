<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

defineOptions({ inheritAttrs: false })

// Copies template text with any filled-in placeholders. The label confirms
// the copy, with no toast or pop-up, and screen readers hear it too.
const props = defineProps<{
  /** The template text as written, with its {placeholders} */
  markdown: string
  label: string
  /** Names what's copied for screen readers, e.g. "Copy Warning" */
  ariaLabel?: string
}>()

const placeholders = inject(templatePlaceholdersKey, undefined)
const blanks = computed(() => blankPlaceholders(props.markdown, placeholders?.values.value ?? {}))
const { copy, copied } = useClipboard({ copiedDuring: 2000 })
const status = ref('')

async function copyText() {
  await copy(placeholders?.fillIn(props.markdown) ?? props.markdown)
  status.value = blanks.value.length
    ? `Copied, with ${blanksLabel(blanks.value.length)} still to fill in.`
    : 'Copied to your clipboard.'
}
watch(copied, (now) => {
  if (!now) status.value = ''
})
</script>

<template>
  <UButton
    :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
    :aria-label="copied ? undefined : props.ariaLabel"
    v-bind="$attrs"
    @click="copyText"
  >
    <!-- Both labels share one grid cell, so the button keeps the width of
         the longer one and nothing beside it moves when it changes -->
    <span class="grid">
      <span
        class="col-start-1 row-start-1"
        :class="{ invisible: copied }"
      >{{ props.label }}</span>
      <span
        class="col-start-1 row-start-1"
        :class="{ invisible: !copied }"
      >Copied</span>
    </span>
  </UButton>
  <span
    class="sr-only"
    role="status"
  >{{ status }}</span>
</template>
