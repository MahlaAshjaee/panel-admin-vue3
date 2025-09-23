<!-- src/views/dashboard/blog/CategoriesPage.vue -->
<template>
  <div class="p-3">
    <!-- هدر صفحه -->
    <b-row align-h="between" class="mb-4">
      <b-col cols="auto">
        <h1 class="h4 pt-1">لیست دسته‌بندی‌ها</h1>
      </b-col>
      <b-col cols="auto">
        <b-button variant="primary" @click="goToCreate">
          <font-awesome-icon :icon="['fas', 'plus']" class="me-2" />
          افزودن دسته‌بندی
        </b-button>
      </b-col>
    </b-row>

    <!-- لیست دسته‌بندی‌ها -->
    <CategoryList
      :categories="categories"
      :loading="loading"
      :error="error"
      @edit="onEditCategory"
      @delete="onDeleteCategory"
    />
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useCategoryList } from "@/composables/blog/useCategoryList";
import CategoryList from "@/components/categories/CategoryList.vue";
import api from "@/plugins/axios";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";

import Swal from "sweetalert2";

const router = useRouter();

const { categories, loading, error, fetchCategories } = useCategoryList();

const goToCreate = () => {
  router.push({ name: "CategoryCreate" });
};

const onEditCategory = (category) => {
  router.push({ name: "CategoryEdit", params: { id: category.id } });
};

const onDeleteCategory = async (id) => {
  const result = await Swal.fire({
    title: "آیا مطمئن هستید؟",
    text: "بعد از حذف، امکان بازیابی وجود ندارد!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "بله، حذف کن",
    cancelButtonText: "انصراف",
  });

  // اگر روی 'انصراف' کلیک شد
  if (!result.isConfirmed) return;

  try {
    await api.delete(`/blog-categories/${id}`);
    fetchCategories();
    toast.success("دسته‌بندی با موفقیت حذف شد", {
      position: "top-center",
      autoClose: 3000,
    });
  } catch (err) {
    console.error("خطا در حذف دسته‌بندی:", err);
    toast.error(" خطا در حذف دسته‌بندی", {
      position: "top-center",
      autoClose: 3000,
    });
  }
};
</script>
