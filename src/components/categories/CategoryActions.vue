<!-- src/components/categories/CategoryActions.vue -->
<template>
  <div class="flex gap-2 justify-center">
    <BButton
      variant="link"
      class="!text-gray-600 p-2 rounded-full hover:!text-yellow-500 transition-colors"
      @click="$emit('edit')"
    >
      <font-awesome-icon class="!text-2xl" :icon="['fas', 'pen-to-square']" />
    </BButton>

    <BButton
      variant="link"
      class="!text-gray-600 p-2 rounded-full hover:!text-red-500 transition-colors"
      @click="$emit('delete')"
    >
      <font-awesome-icon class="!text-xl" :icon="['fas', 'trash']" />
    </BButton>
  </div>
</template>

<script setup>
import { BButton } from "bootstrap-vue-next";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
</script>
