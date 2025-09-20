<template>
  <div class="flex h-screen bg-[#f5f6fa] text-gray-800" dir="rtl">
    <Sidebar />

    <div class="flex-1 flex flex-col">
      <Navbar @toggle-fullscreen="toggleFullScreen" @logout="handleLogout" />

      <main
        class="px-20 py-4 h-full overflow-y-auto"
      >
        <router-view />
      </main>

      <Footer />
    </div>
  </div>
</template>

<script setup>
import Sidebar from "@/components/layout/Sidebar.vue";
import Navbar from "@/components/layout/Navbar.vue";
import Footer from "@/components/layout/Footer.vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useFullScreen } from "@/composables/useFullScreen";

const router = useRouter();
const authStore = useAuthStore();
const { toggleFullScreen } = useFullScreen();

function handleLogout() {
  authStore.logout();
  router.push("/login");
}
</script>
