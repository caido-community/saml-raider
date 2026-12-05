<script setup lang="ts">
import Button from "primevue/button";

import { type LineDiff } from "@/utils";

defineOptions({ name: "AttackDiff" });

const { label, description, effect, diff } = defineProps<{
  label: string;
  description: string;
  effect: string;
  diff: LineDiff;
}>();

defineEmits<{ apply: []; discard: [] }>();
</script>

<template>
  <section
    class="w-full min-w-0 border border-line-subtle rounded overflow-hidden"
  >
    <header
      class="px-2 py-1 flex items-center gap-2 text-caption font-bold uppercase text-fg-default bg-surface-subtle"
    >
      <span class="flex-1 truncate">{{ label }}</span>
      <span class="font-regular normal-case text-fg-muted">
        +{{ diff.added }} / -{{ diff.removed }}
      </span>
      <Button
        label="Discard"
        size="small"
        severity="contrast"
        text
        @click="$emit('discard')"
      />
      <Button label="Apply to request" size="small" @click="$emit('apply')" />
    </header>

    <p class="px-2 py-1.5 text-caption text-fg-default">{{ description }}</p>
    <p
      class="mx-2 mb-1.5 flex items-start gap-2 rounded bg-surface-warn px-2 py-1.5 text-caption text-fg-warn"
    >
      <i class="fas fa-triangle-exclamation mt-0.5 shrink-0" />
      <span>{{ effect }}</span>
    </p>

    <p v-if="diff.isApproximate" class="px-2 pb-1 text-caption text-fg-muted">
      This change is too large to align line by line, so the diff shows the
      whole changed region.
    </p>

    <div class="max-h-80 overflow-auto">
      <div
        v-for="(line, index) in diff.lines"
        :key="index"
        class="px-2 font-mono text-caption whitespace-pre-wrap break-all"
        :class="{
          'bg-surface-success text-fg-success': line.kind === 'Added',
          'bg-surface-danger text-fg-danger': line.kind === 'Removed',
          'text-fg-muted': line.kind === 'Same',
        }"
      >
        {{ line.kind === "Added" ? "+" : line.kind === "Removed" ? "-" : " " }}
        {{ line.text }}
      </div>
    </div>
  </section>
</template>
