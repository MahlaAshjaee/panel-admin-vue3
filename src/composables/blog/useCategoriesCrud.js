// src/composables/blog/useCategoriesCrud.js
import api from "@/plugins/axios";
import { useCategoryList } from "./useCategoryList";

export function useCategoriesCrud() {
  const { fetchCategories } = useCategoryList();

  const createCategory = async (form) => {
    const formData = new FormData();
    mapFormToFormData(form, formData);
    await api.post("/blog-categories", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    await fetchCategories();
  };

  const updateCategory = async (id, form) => {
    const formData = new FormData();
    mapFormToFormData(form, formData);
    await api.post(`/blog-categories/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    await fetchCategories();
  };

  const deleteCategory = async (id) => {
    await api.delete(`/blog-categories/${id}`);
    await fetchCategories();
  };

  const mapFormToFormData = (form, formData) => {
    formData.append("title", form.title || "");
    formData.append("short_description", form.short_description || "");
    formData.append("seo_title", form.seo_title || "");
    formData.append("seo_description", form.seo_description || "");

    // اینجا مپ می‌کنیم به اسم درست برای بک‌اند
    formData.append("description", form.full_description || "");

    if (form.main_image) {
      const mainFile = form.main_image?.file || form.main_image;
      formData.append("main_image", mainFile);
    }

    if (form.icon) {
      const iconFile = form.icon?.file || form.icon;
      formData.append("icon", iconFile);
    }
  };

  return { createCategory, updateCategory, deleteCategory };
}
