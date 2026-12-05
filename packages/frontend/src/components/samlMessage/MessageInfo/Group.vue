<script setup lang="ts">
import { type InfoGroup } from "./useForm";

defineOptions({ name: "MessageInfoGroup" });

const { group } = defineProps<{ group: InfoGroup }>();
</script>

<template>
  <section class="h-full border border-line-subtle rounded overflow-hidden">
    <header
      class="px-2 py-1 text-caption font-bold uppercase text-fg-default bg-surface-subtle"
    >
      {{ group.title }}
    </header>
    <dl class="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 px-2 py-1.5">
      <template v-for="field in group.fields" :key="field.label">
        <dt class="text-caption text-fg-muted whitespace-nowrap">
          {{ field.label }}
        </dt>
        <dd class="text-caption text-fg-default break-all">
          {{ field.value }}
        </dd>
      </template>
    </dl>
  </section>
</template>
