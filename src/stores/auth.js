import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthStore = defineStore("auth", () => {
  const token = ref(localStorage.getItem("token") || null);
  const user = ref(null);

  function setToken(value) {
    token.value = value;
    if (value) {
      localStorage.setItem("token", value);
    } else {
      localStorage.removeItem("token");
    }
  }

  function setUser(data) {
    user.value = data || null;
  }

  function logout() {
    setToken(null);
    setUser(null);
  }

  return { token, user, setToken, setUser, logout };
});
