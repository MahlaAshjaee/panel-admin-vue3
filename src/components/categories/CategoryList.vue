<!-- src/components/categories/CategoryList.vue -->
<template>
  <BTable
    :items="categories"
    :fields="fields"
    small
    striped
    hover
    head-variant="light"
    responsive
    class="rounded-lg border-separate border-spacing-0 overflow-hidden text-lg [&_td]:align-middle [&_th]:align-middle [&_td]:!py-2 [&_td]:!px-3 [&_th]:!py-4 [&_th]:!px-3 [&_thead_th]:bg-gray-400 [&_th]:border-b-2 [&_th]:border-gray-400 [&_td]:border-0 [&_tbody_td]:text-xl [&_tbody_td]:text-gray-800"
  >
    <!-- ستون ردیف -->
    <template #cell(row)="{ index }">
      {{ index + 1 }}
    </template>

    <!-- ستون عنوان دسته -->
    <template #cell(title)="{ item }">
      {{ item.title }}
    </template>

    <!-- ستون ویرایش -->
    <template #cell(actions)="{ item }">
      <CategoryActions
        @edit="$emit('edit', item)"
        @delete="$emit('delete', item.id)"
      />
    </template>
  </BTable>

  <BSpinner v-if="loading" class="mt-3" label="در حال بارگذاری..." />
  <p v-if="error" class="text-red-500 mt-2">{{ error }}</p>
</template>

<script setup>
import { library } from "@fortawesome/fontawesome-svg-core";
import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import CategoryActions from "./CategoryActions.vue";

library.add(faPenToSquare, faTrash);

defineEmits(["edit", "delete"]);

const props = defineProps({
  categories: Array,
  loading: Boolean,
  error: String,
});

const fields = [
  { key: "row", label: "ردیف", class: "text-center" },
  { key: "title", label: "عنوان دسته", class: "text-center" },
  { key: "actions", label: "عملیات", class: "text-center" },
];
</script>
