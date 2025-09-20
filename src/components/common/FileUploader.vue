<!-- src/components/common/FileUploader.vue -->
<template>
  <div>
    <VueFileAgent
      v-model="files"
      accept="image/*"
      deletable
      help-text=""
      placeholder=" "
      :theme="'list'"
      class="custom-dropzone"
      @change="onFilesChanged"
    >
      <template #before-outer>
        <div
          class="uploader-placeholder text-center py-4 text-gray-500"
          @click.stop="openFilePicker"
          style="cursor: pointer"
        >
          <slot name="placeholder">
            {{ placeholder }}
          </slot>
        </div>
      </template>
    </VueFileAgent>

    <input
      type="file"
      ref="manualFileInput"
      accept="image/*"
      class="hidden"
      @change="handleManualSelect"
    />

    <div v-if="error" class="text-danger text-sm mt-1">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { VueFileAgent } from "@boindil/vue-file-agent-next";
import "@boindil/vue-file-agent-next/dist/vue-file-agent-next.css";

const props = defineProps({
  modelValue: {
    type: [File, String, null],
    default: null,
  },
  error: String,
  placeholder: {
    type: String,
    default: "یک فایل انتخاب کنید یا در اینجا بکشید",
  },
});

const emit = defineEmits(["update:modelValue"]);
const files = ref([]);
const manualFileInput = ref(null);

watch(
  () => props.modelValue,
  (val) => {
    if (!val) {
      files.value = [];
    } else if (val instanceof File) {
      files.value = [val];
    } else if (typeof val === "string") {
      files.value = [
        {
          name: val.split("/").pop(),
          url: val,
          size: 0,
          type: "image/*",
          upload: { progress: 100 },
        },
      ];
    }
  },
  { immediate: true }
);

function onFilesChanged(newFiles) {
  if (newFiles && newFiles.length > 0) {
    const rawFile = newFiles[0]?.file || newFiles[0];
    emit("update:modelValue", rawFile instanceof File ? rawFile : null);
  } else {
    emit("update:modelValue", null);
  }
}

function openFilePicker() {
  manualFileInput.value?.click();
}

function handleManualSelect(e) {
  const file = e.target.files[0];
  if (file) {
    files.value = [file];
    emit("update:modelValue", file);
  }
  e.target.value = "";
}
</script>

<style>
.custom-dropzone {
  border: 2px dashed #ccc;
  border-radius: 8px;
  padding: 10px;
  transition: border-color 0.3s;
  height: 200px !important;
}
.custom-dropzone:hover {
  border-color: #999;
}
.custom-dropzone .vfa-list,
.custom-dropzone .vfa-item,
.custom-dropzone .vfa-item-inner {
  height: 100%;
}
.custom-dropzone .vfa-file-preview {
  height: 100% !important;
  position: relative;
}
.custom-dropzone .vfa-file-preview > [class^="file-preview-wrapper-"] {
  position: absolute !important;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
.custom-dropzone .vfa-file-preview img {
  object-fit: cover;
  width: 100% !important;
  height: 100% !important;
}
</style>

