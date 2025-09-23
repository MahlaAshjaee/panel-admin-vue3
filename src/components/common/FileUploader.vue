
<template>
  <FilePond
      v-bind="pondOptions"
    :files="props.modelValue
      ? (typeof props.modelValue === 'string'
          ? [{ source: props.modelValue, options: { type: 'remote' } }]
          : [ { source: props.modelValue } ])
      : []"
    @updatefiles="updateFiles"
  />
</template>
<script setup>
import vueFilePond from "vue-filepond"
import FilePondPluginImagePreview from "filepond-plugin-image-preview"
import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type"

import "filepond/dist/filepond.min.css"
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.css"

const props = defineProps({
  modelValue:  {
    type: [File, String],
    default: null
  }
})

const emit = defineEmits(["update:modelValue"])

const FilePond = vueFilePond(
  FilePondPluginImagePreview,
  FilePondPluginFileValidateType
)

const updateFiles = (fileItems) => {
  const files = fileItems.map(fileItem => fileItem.file)
  emit("update:modelValue", files.length > 0 ? files[0] : null)
}

const pondOptions = {
  acceptedFileTypes: ["image/*"],
  allowMultiple: false,
  labelIdle: `
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
      <div style="font-family:YekanBakh,sans-serif;font-size:16px;color:#666;">تصویر خود را بارگذاری کنید</div>
      <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" fill="none" viewBox="0 0 24 24" stroke="#888" stroke-width="1.8">
        <path stroke-linecap="round" stroke-linejoin="round" d="M3 15a4 4 0 01.88-7.903A5 5 0 1115.9 6h.1a5 5 0 01.19 9.996H5a4 4 0 01-2-7.5z" />
        <path stroke-linecap="round" stroke-linejoin="round" d="M12 16V8m0 0l-3 3m3-3l3 3" />
      </svg>
    </div>
  `
}
</script>



<style scoped>
:deep(.filepond--drop-label) {
  min-height: 170px;
  border: 2px dashed #ccc;
  border-radius: 10px;
  background: #fff;
  transition: all 0.2s ease-in-out;
}
:deep(.filepond--drop-label:hover) {
  border-color: #999;
  background: #fafafa;
}
</style>
