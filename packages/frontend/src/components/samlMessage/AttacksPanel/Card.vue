<script setup lang="ts">
defineOptions({ name: "AttacksCard" });

const { title, hint = "" } = defineProps<{ title: string; hint?: string }>();
</script>

<template>
  <section
    class="w-full min-w-0 border border-line-subtle rounded overflow-hidden"
  >
    <header class="px-3 py-1.5 flex items-baseline gap-2 bg-surface-subtle">
      <span class="text-caption font-bold uppercase text-fg-default">
        {{ title }}
      </span>
      <span v-if="hint !== ''" class="text-caption text-fg-subtle">{{
        hint
      }}</span>
    </header>

    <div class="px-3 py-2 flex flex-wrap items-center gap-2">
      <slot />
      <div class="flex-1" />
      <div class="flex items-center gap-2">
        <slot name="actions" />
      </div>
    </div>
  </section>
</template>
