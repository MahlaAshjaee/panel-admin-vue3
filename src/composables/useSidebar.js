import { ref, watch } from "vue";
import { useRoute } from "vue-router";

export function useSidebar() {
  const route = useRoute();
  const openMenus = ref({}); 

  const toggleMenu = (menuTitle) => {
    openMenus.value[menuTitle] = !openMenus.value[menuTitle];
  };

  watch(
    () => route.path,
    (newPath) => {
      if (newPath.startsWith("/dashboard/blog")) {
        openMenus.value["بلاگ"] = true;
      }
    },
    { immediate: true }
  );

  return {
    openMenus,
    toggleMenu,
  };
}
