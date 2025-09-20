// src/composables/blog/useCategoryList.js
import { ref, onMounted } from "vue";
import api from "@/plugins/axios"; // از axios.js خودت

// ✅ state سراسری
const categories = ref([]);
const loading = ref(false);
const error = ref(null);

export function useCategoryList() {
  const fetchCategories = async () => {
    loading.value = true;
    error.value = null;
    try {
      const { data } = await api.get("/blog-categories");

      console.log("API Response:", data);

      if (data.status && Array.isArray(data.data)) {
        categories.value = data.data;
      } else if (data.status && data.data) {
        categories.value = [data.data];
      } else {
        throw new Error("Failed to fetch categories");
      }
    } catch (err) {
      console.error(err);
      error.value = err.message || "خطا در دریافت داده‌ها";
    } finally {
      loading.value = false;
    }
  };

  onMounted(fetchCategories);

  return {
    categories,
    loading,
    error,
    fetchCategories,
  };
}
