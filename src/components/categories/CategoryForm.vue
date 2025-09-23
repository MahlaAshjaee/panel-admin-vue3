<!-- components/categories/CategoryForm.vue -->
<template>
  <b-form @submit.prevent="handleSubmit">
    <b-card>
      <b-card-body class="space-y-8">
        <!-- عنوان -->
        <b-form-group label="عنوان دسته‌بندی">
          <b-form-input v-model="form.title" required />
          <b-form-invalid-feedback v-if="errors.title">
            {{ errors.title }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- توضیح کوتاه -->
        <b-form-group label="توضیح کوتاه">
          <b-form-input v-model="form.short_description" required />
          <b-form-invalid-feedback v-if="errors.short_description">
            {{ errors.short_description }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- عنوان سئو -->
        <b-form-group label="عنوان سئو">
          <b-form-input v-model="form.meta_title" required />
          <b-form-invalid-feedback v-if="errors.meta_title">
            {{ errors.meta_title }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- توضیحات سئو -->
        <b-form-group label="توضیحات سئو">
          <b-form-input v-model="form.meta_description" required />
          <b-form-invalid-feedback v-if="errors.meta_description">
            {{ errors.meta_description }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- تصویر اصلی -->
        <b-form-group label="تصویر اصلی">
          <FileUploader
            :key="uploaderMainKey"
            v-model="form.main_image"
            required
          />
          <b-form-invalid-feedback v-if="errors.main_image">
            {{ errors.main_image }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- آیکن -->
        <b-form-group label="آیکن">
          <FileUploader :key="uploaderIconKey" v-model="form.icon" required />
          <b-form-invalid-feedback v-if="errors.icon">
            {{ errors.icon }}
          </b-form-invalid-feedback>
        </b-form-group>

        <!-- توضیحات کامل -->
        <b-form-group label="توضیحات کامل">
          <QuillEditor
            :key="quillKey"
            class="rounded-lg border"
            v-model:content="form.description"
            content-type="html"
            :options="editorOptions"
          />
          <b-form-invalid-feedback v-if="errors.description">
            {{ errors.description }}
          </b-form-invalid-feedback>
        </b-form-group>
      </b-card-body>

      <b-card-footer class="d-flex justify-content-between py-4">
        <b-button variant="secondary" @click="$router.back()">انصراف</b-button>
        <b-button type="submit" variant="primary" :disabled="loading">
          <b-spinner small v-if="loading" class="me-2" />
          ثبت
        </b-button>
      </b-card-footer>
    </b-card>
  </b-form>
</template>
<script setup>
import { reactive, ref, nextTick, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import api from "@/plugins/axios";
import { QuillEditor } from "@vueup/vue-quill";
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import FileUploader from "@/components/common/FileUploader.vue";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

const route = useRoute();
const router = useRouter();
const isEditMode = !!route.params.id;

const loading = ref(false);
const quillKey = ref(0);
const uploaderMainKey = ref(0);
const uploaderIconKey = ref(0);

const form = reactive({
  title: "",
  short_description: "",
  meta_title: "",
  meta_description: "",
  description: "",
  main_image: null,
  icon: null,
});

const errors = reactive({
  title: "",
  short_description: "",
  meta_title: "",
  meta_description: "",
  description: "",
  main_image: null,
  icon: null,
});

const editorOptions = {
  placeholder: "توضیحات دسته‌بندی را وارد کنید...",
};

function buildFormData() {
  const fd = new FormData();
  fd.append("title", form.title);
  fd.append("short_description", form.short_description);
  fd.append("meta_title", form.meta_title);
  fd.append("meta_description", form.meta_description);
  fd.append("description", form.description);
  if (form.main_image instanceof File) fd.append("main_image", form.main_image);
  if (form.icon instanceof File) fd.append("icon", form.icon);
  return fd;
}

function resetForm() {
  Object.keys(form).forEach((key) => {
    form[key] = key === "main_image" || key === "icon" ? null : "";
  });

  setTimeout(() => {
    nextTick(() => {
      quillKey.value++;
      uploaderMainKey.value++;
      uploaderIconKey.value++;
    });
  }, 50); // جلوگیری از رندر وسط toast
}

async function fetchCategory() {
  try {
    const { data } = await api.get(`/blog-categories/${route.params.id}`);
    const payload = data.data || {};

    const assetBase = `${import.meta.env.VITE_API_BASE_URL}/storage`;
    form.title = payload.title || "";
    form.short_description = payload.short_description || "";
    form.meta_title = payload.meta_title || "";
    form.meta_description = payload.meta_description || "";
    form.description = payload.description || "";

    form.main_image = payload.main_image
      ? `${assetBase}/${payload.main_image}`
      : null;

    form.icon = payload.icon ? `${assetBase}/${payload.icon}` : null;
  } catch (err) {
    toast.error("خطا در دریافت اطلاعات دسته‌بندی");
  }
}

async function handleSubmit() {
  loading.value = true;
  try {
    const fd = buildFormData();

    if (isEditMode) {
      // حالت ویرایش
      await api.put(`/blog-categories/${route.params.id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("دسته‌بندی با موفقیت ویرایش شد", {
        position: "top-center",
        autoClose: 3000,
      });
    } else {
      // حالت افزودن
      await api.post("/blog-categories", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("دسته‌بندی با موفقیت اضافه شد", {
        position: "top-center",
        autoClose: 3000,
      });
      resetForm();
    }

    api.get("/blog-categories").then((r) => console.log(r.data));
  } catch (e) {
    toast.error("❌ خطا در ثبت دسته‌بندی", {
      position: "top-center",
    });
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  if (isEditMode) {
    (async () => {
      await fetchCategory();
      await nextTick();
      uploaderMainKey.value++;
      uploaderIconKey.value++;
    })();
  }
});
</script>

<style scoped>
.form-space > *:not(:last-child) {
  margin-bottom: 1rem;
}

:deep(.ql-editor) {
  direction: rtl;
  text-align: right;
  min-height: 150px;
}
:deep(.form-control) {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
  border-radius: 0.4rem;
}
</style>
