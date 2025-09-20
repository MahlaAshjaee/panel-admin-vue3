<template>
  <div class="p-3">
    <!-- هدر صفحه -->
    <b-row align-h="between" class="mb-4">
      <b-col cols="auto">
        <h1 class="h4 pt-1">
          {{ isEditMode ? "ویرایش دسته‌بندی" : "ایجاد دسته‌بندی جدید" }}
        </h1>
      </b-col>
      <b-col cols="auto">
        <b-button variant="secondary" @click="goBack">
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="me-2" />
          بازگشت به لیست
        </b-button>
      </b-col>
    </b-row>

    <!-- فرم -->
    <CategoryForm
      :form="form"
      :errors="errors"
      :loading="loading"
      @submit="handleSubmit"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useCategoriesCrud } from "@/composables/blog/useCategoriesCrud";
import { useToast } from "bootstrap-vue-next";
import CategoryForm from "@/components/categories/CategoryForm.vue";

const route = useRoute();
const router = useRouter();
const toast = useToast();
const { createCategory, updateCategory, getCategoryById } = useCategoriesCrud();

const id = route.params.id;
const isEditMode = computed(() => !!id);

const loading = ref(false);
const errors = ref({});

const form = ref({
  title: "",
  short_description: "",
  seo_title: "",
  seo_description: "",
  main_image: null,
  icon: null,
  parent_id: null,
  full_description: "",
});

onMounted(async () => {
  if (isEditMode.value) {
    loading.value = true;
    try {
      const category = await getCategoryById(id);
      form.value = {
        title: category.title || "",
        short_description: category.short_description || "",
        seo_title: category.seo_title || "",
        seo_description: category.seo_description || "",
        main_image: null,
        icon: null,
        parent_id: category.parent_id || null,
        full_description: category.description || "",
      };
    } catch {
      toast.show("خطا در دریافت اطلاعات دسته‌بندی", { variant: "danger" });
    } finally {
      loading.value = false;
    }
  }
});

const goBack = () => router.push({ name: "Categories" });

const handleSubmit = async (payload) => {
  loading.value = true;
  errors.value = {};

  try {
    const formData = new FormData();
    formData.append("title", payload.title || "");

    // گرفتن محتوا از full_description و مپ به description
    formData.append("description", payload.full_description?.trim() || "");

    formData.append("short_description", payload.short_description || "");
    formData.append("seo_title", payload.seo_title || "");
    formData.append("seo_description", payload.seo_description || "");

    // main_image استخراج فایل واقعی از Vue File Agent
    const mainImageFile =
      Array.isArray(payload.main_image) && payload.main_image.length
        ? payload.main_image[0].file || payload.main_image[0]
        : null;
    if (mainImageFile) formData.append("main_image", mainImageFile);

    const iconFile =
      Array.isArray(payload.icon) && payload.icon.length
        ? payload.icon[0].file || payload.icon[0]
        : null;
    if (iconFile) formData.append("icon", iconFile);

    if (payload.parent_id) {
      formData.append("parent_id", payload.parent_id);
    }

    if (isEditMode.value) {
      await updateCategory(id, formData);
      toast.show("ویرایش با موفقیت انجام شد", { variant: "success" });
    } else {
      await createCategory(formData);
      toast.show("ایجاد با موفقیت انجام شد", { variant: "success" });
    }
    goBack();
  } catch (err) {
    if (err.response?.status === 422) {
      errors.value = err.response.data.errors || {};
      console.error("Validation Errors:", err.response.data.errors);
    } else {
      toast.show("خطای غیرمنتظره رخ داد", { variant: "danger" });
    }
  } finally {
    loading.value = false;
  }
};
</script>
