<!-- src/views/dashboard/blog/CategoriesPage.vue -->
<template>
  <div class="p-3">
    <!-- هدر صفحه -->
    <b-row align-h="between" class="mb-4">
      <b-col cols="auto">
        <h1 class="h4 pt-1">لیست دسته‌بندی‌ها</h1>
      </b-col>
      <b-col cols="auto">
        <b-button
          variant="primary"
          @click="goToCreate"
        >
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
import { useCategoriesCrud } from "@/composables/blog/useCategoriesCrud";
import CategoryList from "@/components/categories/CategoryList.vue";

const router = useRouter();

const { categories, loading, error } = useCategoryList();
const { deleteCategory } = useCategoriesCrud();

const goToCreate = () => {
  router.push({ name: "CategoryCreate" });
};

const onEditCategory = (category) => {
  router.push({ name: "CategoryEdit", params: { id: category.id } });
};

const onDeleteCategory = async (id) => {
  if (confirm("آیا از حذف این دسته‌بندی مطمئن هستید؟")) {
    try {
      await deleteCategory(id);
    } catch (err) {
      console.error("خطا در حذف دسته‌بندی:", err);
    }
  }
};
</script>
