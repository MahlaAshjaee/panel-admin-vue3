// src/composables/blog/useCategoryForm.js
import { reactive, toRefs } from "vue";

export default function useCategoryForm(initialForm) {
  const localForm = reactive({
    title: initialForm.title || "",
    short_description: initialForm.short_description || "",
    meta_title: initialForm.meta_title || "",
    meta_description: initialForm.meta_description || "",
    main_image: initialForm.main_image || null,
    icon: initialForm.icon || null,
    description: initialForm.description || "",
  });

  const errors = reactive({
    title: "",
    short_description: "",
    meta_title: "",
    meta_description: "",
    main_image: "",
    icon: "",
    description: "",
  });

  function checkFileOrString(val) {
    return val instanceof File || typeof val === "string";
  }

  function validate() {
    let valid = true;
    Object.keys(errors).forEach((key) => (errors[key] = ""));

    if (!localForm.title) {
      errors.title = "عنوان الزامی است";
      valid = false;
    }
    if (!localForm.short_description) {
      errors.short_description = "توضیح کوتاه الزامی است";
      valid = false;
    }
    if (!localForm.meta_title) {
      errors.meta_title = "عنوان سئو الزامی است";
      valid = false;
    }
    if (!localForm.meta_description) {
      errors.meta_description = "توضیحات سئو الزامی است";
      valid = false;
    }
    if (!checkFileOrString(localForm.main_image)) {
      errors.main_image = "عکس الزامی است";
      valid = false;
    }
    if (!checkFileOrString(localForm.icon)) {
      errors.icon = "عکس الزامی است";
      valid = false;
    }
    return valid;
  }

  async function handleSubmit() {
    if (!validate()) {
      console.warn("Validation failed", { ...errors });
      return null;
    }

    const formData = new FormData();
    Object.keys(localForm).forEach((key) => {
      formData.append(key, localForm[key]);
    });
    return formData;
  }

  return {
    ...toRefs(localForm),
    localForm,
    errors,
    handleSubmit,
  };
}
