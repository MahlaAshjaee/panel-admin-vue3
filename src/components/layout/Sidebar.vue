<template>
  <aside class="w-64 bg-white border-l border-gray-200 flex flex-col shadow-md">
    <div class="flex items-center gap-2 p-4 border-b border-gray-200">
      <img src="@/assets/img/logo.svg" alt="لوگو" />
    </div>

    <nav class="p-4 space-y-1">
      <template v-for="(item, index) in menuItems" :key="index">
        <router-link
          v-if="!item.children"
          :to="item.route"
          exact-active-class="bg-gray-100 border-l-4 border-blue-500 rounded-md text-gray-800 text-lg"
          class="flex items-center gap-2 text-xl px-3 py-2 rounded-md text-gray-700 hover:bg-black/5 hover:shadow-inner hover:text-gray-800 transition-all duration-200 no-underline"
        >
          <i :class="item.icon" class="text-2xl"></i>
          {{ item.title }}
        </router-link>

        <div v-else>
          <button
            @click="toggleMenu(item.title)"
            class="flex items-center justify-between w-full px-3 py-2 rounded-md text-gray-700 hover:bg-black/5 hover:shadow-inner hover:text-gray-800 transition-all duration-200"
          >
            <span class="flex items-center text-xl gap-2">
              <i :class="item.icon"></i>
              {{ item.title }}
            </span>
            <i
              :class="[
                'bi transition-transform duration-300',
                openMenus[item.title]
                  ? 'bi-chevron-up rotate-180'
                  : 'bi-chevron-down',
              ]"
            ></i>
          </button>

          <transition
            enter-active-class="transition-all duration-300 ease-out overflow-hidden"
            leave-active-class="transition-all duration-300 ease-in overflow-hidden"
            enter-from-class="max-h-0 opacity-0"
            enter-to-class="max-h-screen opacity-100"
            leave-from-class="max-h-screen opacity-100"
            leave-to-class="max-h-0 opacity-0"
          >
            <div
              v-if="openMenus[item.title]"
              class="ml-6 mt-1 flex flex-col gap-1"
            >
              <router-link
                v-for="(child, idx) in item.children"
                :key="idx"
                :to="child.route"
                active-class="bg-gray-100 border-l-4 border-blue-500 rounded-md text-gray-800"
                class="px-3 py-2 text-lg rounded-md text-gray-700 hover:bg-black/5 hover:shadow-inner hover:text-gray-800 transition-all duration-200 no-underline"
              >
                {{ child.title }}
              </router-link>
            </div>
          </transition>
        </div>
      </template>
    </nav>
  </aside>
</template>

<script setup>
import menuItems from "@/data/sidebarMenu";
import { useSidebar } from "@/composables/useSidebar";

const { openMenus, toggleMenu } = useSidebar();
</script>
