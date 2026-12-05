<script setup lang="ts">
import Button from "primevue/button";
import Menu from "primevue/menu";
import { type Certificate } from "shared";

import { useForm } from "./useForm";

import { RenameDialog } from "@/components/certificates/RenameDialog";

defineOptions({ name: "CertificateDetail" });

const { certificate, isBusy } = defineProps<{
  certificate: Certificate;
  isBusy: boolean;
}>();

const emit = defineEmits<{
  rename: [label: string];
  remove: [];
  clone: [];
  cloneChain: [];
  exportCertificate: [];
  exportPrivateKey: [];
  attachPrivateKey: [pem: string];
  error: [message: string];
}>();

const form = useForm({ certificate: () => certificate, emit });
</script>

<template>
  <div class="h-full min-h-0 flex flex-col">
    <div
      class="shrink-0 flex items-center justify-between gap-4 p-4 border-b border-line-subtle"
    >
      <h3 class="min-w-0 truncate text-heading font-bold">
        {{ certificate.label }}
      </h3>
      <div class="shrink-0 flex flex-wrap items-center justify-end gap-1.5">
        <span
          v-for="badge in form.badges.value"
          :key="badge.label"
          class="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-caption"
          :class="badge.className"
        >
          <i v-if="badge.icon !== undefined" :class="badge.icon" />
          {{ badge.label }}
        </span>
      </div>
    </div>

    <div class="flex-1 min-h-0 overflow-auto flex flex-col gap-3 p-4">
      <p
        v-if="form.expiry.value.kind !== 'Valid'"
        class="shrink-0 text-caption px-3 py-2 rounded border border-line-warn bg-surface-warn text-fg-warn"
      >
        <i class="fas fa-triangle-exclamation mr-1.5" />
        {{ form.expiry.value.message }}
      </p>

      <section
        v-for="group in form.groups.value"
        :key="group.title"
        class="shrink-0 rounded border border-line-subtle overflow-hidden"
      >
        <header
          class="flex items-center gap-2 px-3 py-2 bg-surface-subtle border-b border-line-subtle"
        >
          <h4 class="text-caption font-bold text-fg-default">
            {{ group.title }}
          </h4>
          <i
            v-if="group.isSigned"
            v-tooltip.right="'Covered by the certificate signature'"
            class="fas fa-lock text-caption text-fg-subtle"
          />
        </header>
        <dl
          class="grid grid-cols-[minmax(8rem,max-content)_minmax(0,1fr)] gap-x-5 gap-y-2 p-3"
        >
          <template v-for="field in group.fields" :key="field.label">
            <dt class="text-caption font-medium text-fg-muted">
              {{ field.label }}
            </dt>
            <dd class="text-caption text-fg-default break-all select-text">
              {{ field.value }}
            </dd>
          </template>
        </dl>
      </section>
    </div>

    <div
      class="shrink-0 flex flex-wrap items-center justify-between gap-2 p-4 border-t border-line-subtle"
    >
      <Button
        label="Delete"
        icon="fas fa-trash"
        severity="danger"
        outlined
        size="small"
        :disabled="isBusy"
        @click="form.confirmRemove"
      />

      <div class="flex flex-wrap items-center gap-2">
        <Button
          label="Rename"
          icon="fas fa-pen"
          plain
          outlined
          class="!text-fg-default"
          size="small"
          :disabled="isBusy"
          @click="form.openRename"
        />
        <Button
          v-if="form.hasPrivateKey.value"
          label="Export key"
          icon="fas fa-key"
          plain
          outlined
          class="!text-fg-default"
          size="small"
          :disabled="isBusy"
          @click="form.confirmExportPrivateKey"
        />
        <Button
          v-else
          label="Attach key"
          icon="fas fa-key"
          plain
          outlined
          class="!text-fg-default"
          size="small"
          :disabled="isBusy"
          @click="form.attachPrivateKey"
        />
        <Button
          v-tooltip.top="'More actions'"
          icon="fas fa-ellipsis"
          plain
          outlined
          class="!text-fg-default"
          size="small"
          aria-label="More actions"
          :disabled="isBusy"
          @click="form.toggleMore"
        />
        <Menu :ref="form.setMoreMenu" :model="form.moreActions.value" popup />
        <Button
          label="Export"
          icon="fas fa-download"
          size="small"
          :disabled="isBusy"
          @click="form.exportCertificate"
        />
      </div>
    </div>

    <input
      :ref="form.setKeyInput"
      type="file"
      accept=".pem,.key,.der,.p8,.txt"
      class="hidden"
      @change="form.onKeyFile"
    />

    <RenameDialog
      v-model:visible="form.isRenameOpen.value"
      :current-label="certificate.label"
      :is-busy="isBusy"
      @rename="form.rename"
    />
  </div>
</template>
