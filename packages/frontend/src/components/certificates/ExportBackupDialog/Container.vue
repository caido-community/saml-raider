<script setup lang="ts">
import Button from "primevue/button";
import Checkbox from "primevue/checkbox";
import Dialog from "primevue/dialog";

import { useForm } from "./useForm";

import { type Maybe } from "@/utils";

defineOptions({ name: "ExportBackupDialog" });

const visible = defineModel<boolean>("visible", { default: false });

const { isBusy = false, error = undefined } = defineProps<{
  isBusy?: boolean;
  error?: Maybe<string>;
}>();

const emit = defineEmits<{ export: [includePrivateKeys: boolean] }>();

const form = useForm((includePrivateKeys) =>
  emit("export", includePrivateKeys),
);
</script>

<template>
  <Dialog
    v-model:visible="visible"
    modal
    header="Export certificate backup"
    class="w-135 max-w-11/12"
    @show="form.reset"
  >
    <p class="text-caption text-fg-default">
      Choose whether the backup should remain useful for signing or contain
      public certificates only.
    </p>

    <label
      class="mt-4 flex items-start gap-3 rounded border border-line-subtle p-3"
    >
      <Checkbox
        v-model="form.includePrivateKeys.value"
        binary
        input-id="includeKeys"
      />
      <span class="flex flex-col gap-0.5">
        <span class="text-caption font-medium text-fg-default">
          Include private keys
        </span>
        <span class="text-caption text-fg-muted">
          Required to restore certificates that can sign SAML messages. The
          exported file is not encrypted.
        </span>
      </span>
    </label>

    <p
      v-if="error !== undefined"
      class="mt-3 rounded border border-line-danger bg-surface-danger p-3 text-caption text-fg-danger"
    >
      {{ error }}
    </p>

    <template #footer>
      <Button
        label="Cancel"
        size="small"
        severity="contrast"
        outlined
        :disabled="isBusy"
        @click="visible = false"
      />
      <Button
        label="Export backup"
        icon="fas fa-download"
        size="small"
        :loading="isBusy"
        @click="form.submit"
      />
    </template>
  </Dialog>
</template>
