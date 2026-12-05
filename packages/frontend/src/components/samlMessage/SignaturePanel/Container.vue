<script setup lang="ts">
import Button from "primevue/button";

import { useForm } from "./useForm";

import { type CertificateService } from "@/services/certificates";

defineOptions({ name: "SignaturePanel" });

const { xml, service } = defineProps<{
  xml: string;
  service: CertificateService;
}>();

const form = useForm(() => xml, service);
</script>

<template>
  <section
    class="w-full min-w-0 border border-line-subtle rounded overflow-hidden"
  >
    <header
      class="px-2 py-1 flex items-center gap-2 text-caption font-bold uppercase text-fg-default bg-surface-subtle"
    >
      <span class="flex-1">Signatures</span>
      <Button
        label="Check"
        icon="fas fa-certificate"
        size="small"
        severity="contrast"
        :disabled="form.isChecking.value"
        @click="form.check"
      />
    </header>

    <p
      v-if="form.state.value.kind === 'Idle'"
      class="px-2 py-1.5 text-caption text-fg-muted"
    >
      Check this message to verify its signatures and look for signature
      wrapping.
    </p>

    <p
      v-else-if="form.state.value.kind === 'Checking'"
      class="px-2 py-1.5 text-caption text-fg-muted"
    >
      Checking signatures…
    </p>

    <p
      v-else-if="form.state.value.kind === 'Unparseable'"
      class="px-2 py-1.5 text-caption text-fg-danger"
    >
      This message is not well-formed XML, so its signatures cannot be read.
    </p>

    <p
      v-else-if="form.rows.value.length === 0"
      class="px-2 py-1.5 text-caption text-fg-muted"
    >
      This message carries no signature.
    </p>

    <div v-else class="flex flex-col">
      <p
        v-if="form.warning.value !== ''"
        class="mx-2 my-1.5 flex items-start gap-2 rounded bg-surface-warn px-2 py-1.5 text-caption text-fg-warn"
      >
        <i class="fas fa-triangle-exclamation mt-0.5 shrink-0" />
        <span>{{ form.warning.value }}</span>
      </p>

      <div
        v-for="row in form.rows.value"
        :key="row.index"
        class="flex items-start gap-2 px-2 py-1.5"
      >
        <span
          class="rounded px-1.5 py-0.5 text-caption shrink-0"
          :class="{
            'bg-surface-success text-fg-success': row.tone === 'Good',
            'bg-surface-danger text-fg-danger': row.tone === 'Bad',
            'bg-surface-subtle text-fg-default': row.tone === 'Unknown',
          }"
        >
          {{ row.label }}
        </span>
        <div class="min-w-0 flex-1">
          <p class="text-caption text-fg-default">{{ row.detail }}</p>
          <p class="text-caption text-fg-subtle truncate">
            covers {{ row.coveredId === "" ? "nothing" : row.coveredId }} · in
            {{ row.parentPath }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
