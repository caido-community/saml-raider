<script setup lang="ts">
defineOptions({ name: "EmptyState" });

const {
  icon,
  title,
  message = undefined,
} = defineProps<{
  icon: string;
  title: string;
  message?: string;
}>();
</script>

<template>
  <div
    class="h-full min-h-0 flex flex-col items-center justify-center gap-3 p-6 text-center"
  >
    <i :class="icon" class="icon-message text-fg-subtle" />
    <p class="text-body font-bold text-fg-strong">{{ title }}</p>
    <p v-if="message !== undefined" class="text-caption text-fg-muted max-w-md">
      {{ message }}
    </p>
    <slot />
  </div>
</template>
