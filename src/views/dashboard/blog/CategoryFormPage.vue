<!-- src/views/dashboard/blog/CategoryFormPage.vue -->
<template>
  <div class="p-3">
    <!-- هدر صفحه -->
    <b-row align-h="between" class="mb-4">
      <b-col cols="auto">
        <h1 class="h4 pt-1">{{ !isEditMode ? "ایجاد دسته بندی جدید" : "ویرایش دسته بندی جدید" }}</h1>
      </b-col>
      <b-col cols="auto">
        <b-button
          variant="secondary"
          @click="$router.push({ name: 'Categories' })"
        >
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="me-2" />
          بازگشت به لیست
        </b-button>
      </b-col>
    </b-row>

    <!-- فرم اصلی -->
    <CategoryForm />
  </div>
</template>

<script setup>
import CategoryForm from "@/components/categories/CategoryForm.vue";
import { useRoute } from "vue-router";
const route = useRoute();
const isEditMode = !!route.params.id;
</script>
