<!-- views/dashboard/blog/CategoryEdit.vue -->
<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import CategoryForm from "@/components/categories/CategoryForm.vue";

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const form = ref({
  title: "",
  short_description: "",
  meta_title: "",
  meta_description: "",
  main_image: null,
  icon: null,
  description: "",
});

onMounted(async () => {
  loading.value = true;
  try {
    const { data } = await axios.get(`/api-categories/${route.params.id}`);
    form.value = data;
  } finally {
    loading.value = false;
  }
});

const updateCategory = async (updatedForm) => {
  loading.value = true;
  try {
    await axios.put(`/api-categories/${route.params.id}`, updatedForm);
    router.push("/categories");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <CategoryForm
    :form="form"
    :submitting="loading"
    @submit="updateCategory"
    @cancel="router.push('/categories')"
  />
</template>
