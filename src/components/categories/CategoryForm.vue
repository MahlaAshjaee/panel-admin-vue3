<template>
  <b-form @submit.prevent="submitForm">
    <b-card>
      <b-card-body class="form-space">
        <!-- عنوان -->
        <b-row>
          <b-col md="6">
            <b-form-group label="عنوان دسته‌بندی" :state="!errors?.title">
              <b-form-input v-model="form.title" />
              <b-form-invalid-feedback v-if="errors?.title">
                {{ errors.title[0] }}
              </b-form-invalid-feedback>
            </b-form-group>
          </b-col>

          <b-col md="6">
            <b-form-group
              label="توضیح کوتاه"
              :state="!errors?.short_description"
            >
              <b-form-input v-model="form.short_description" />
              <b-form-invalid-feedback v-if="errors?.short_description">
                {{ errors.short_description[0] }}
              </b-form-invalid-feedback>
            </b-form-group>
          </b-col>
        </b-row>

        <!-- سئو -->
        <b-form-group label="عنوان برای سئو" :state="!errors?.seo_title">
          <b-form-input v-model="form.seo_title" />
          <b-form-invalid-feedback v-if="errors?.seo_title">
            {{ errors.seo_title[0] }}
          </b-form-invalid-feedback>
        </b-form-group>

        <b-form-group
          label="توضیحات برای سئو"
          :state="!errors?.seo_description"
        >
          <b-form-input v-model="form.seo_description" />
          <b-form-invalid-feedback v-if="errors?.seo_description">
            {{ errors.seo_description[0] }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- فایل‌ها -->
        <b-form-group label="تصویر اصلی" :state="!errors?.main_image">
          <FileUploader @file-selected="(file) => (form.main_image = file)" />
          <b-form-invalid-feedback v-if="errors?.main_image">
            {{ errors.main_image[0] }}
          </b-form-invalid-feedback>
        </b-form-group>

        <b-form-group label="آیکن">
          <FileUploader @file-selected="(file) => (form.icon = file)" />
        </b-form-group>

        <!-- توضیحات کامل -->
        <b-form-group label="توضیحات کامل" :state="!errors?.description">
          <QuillEditor
            v-model="form.full_description"
            :options="editorOptions"
            class="bg-white"
          />
          <b-form-invalid-feedback v-if="errors?.description">
            {{ errors.description[0] }}
          </b-form-invalid-feedback>
        </b-form-group>
      </b-card-body>

      <b-card-footer class="d-flex justify-content-between">
        <b-button variant="secondary" @click="$router.back()">انصراف</b-button>
        <b-button type="submit" variant="primary" :disabled="loading">
          <b-spinner small v-if="loading" class="me-2" /> ثبت
        </b-button>
      </b-card-footer>
    </b-card>
  </b-form>
</template>

<script setup>
import { QuillEditor } from "@vueup/vue-quill";
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import FileUploader from "@/components/common/FileUploader.vue";

const props = defineProps({
  form: { type: Object, required: true },
  errors: { type: Object, default: () => ({}) },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(["submit"]);

const editorOptions = {
  placeholder: "توضیحات دسته‌بندی را وارد کنید...",
  theme: "snow",
};

const submitForm = () => {
  emit("submit", { ...props.form });
};
</script>

<style scoped>
.form-space > *:not(:last-child) {
  margin-bottom: 1rem;
}
</style>
