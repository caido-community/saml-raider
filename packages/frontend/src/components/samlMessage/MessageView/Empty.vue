<script setup lang="ts">
defineOptions({ name: "MessageViewEmpty" });

const { icon, message } = defineProps<{ icon: string; message: string }>();
</script>

<template>
  <div
    class="h-full w-full min-h-0 min-w-0 flex flex-col items-center justify-center gap-3 text-fg-muted"
  >
    <i :class="icon" class="icon-message opacity-60" />
    <p class="text-caption max-w-xs text-center">{{ message }}</p>
  </div>
</template>
