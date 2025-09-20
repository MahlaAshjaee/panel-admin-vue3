<template>
  <div
    class="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#28243e] to-[#201e2e] px-4"
    dir="rtl"
  >
    <div
      class="flex w-full max-w-5xl bg-gradient-to-br from-[#1f1b2f]/95 via-[#343158]/90 to-[#232136]/95 rounded-3xl shadow-2xl overflow-hidden"
    >
      <div class="flex w-full md:w-1/2 flex-col justify-center p-10 space-y-6">
        <div class="flex flex-col text-center">
          <div class="flex justify-center items-center gap-2 mb-2">
            <i
              class="bi bi-shield-lock text-yellow-400 text-2xl drop-shadow-md"
            ></i>
            <h1 class="text-2xl font-bold text-white drop-shadow-md">
              پنل ادمین
            </h1>
          </div>
          <p class="text-gray-400 text-sm">
            برای ورود به پنل کاربری اطلاعات خود را وارد کنید
          </p>
        </div>

        <form @submit.prevent="onSubmit" class="space-y-5">
          <div class="relative">
            <input
              v-model="phone"
              v-bind="phoneAttrs"
              type="tel"
              placeholder="شماره موبایل خود را وارد کنید"
              autocomplete="tel"
              class="w-full bg-[#2b2740] text-white border border-gray-500 rounded-lg px-12 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400 text-right"
            />
            <i
              class="bi bi-phone text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-xl"
            ></i>
            <p v-if="errors.phone" class="text-red-400 text-sm mt-1">
              {{ errors.phone }}
            </p>
          </div>

          <div class="relative pb-8">
            <input
              v-model="password"
              v-bind="passwordAttrs"
              :type="showPassword ? 'text' : 'password'"
              placeholder="رمز عبور خود را وارد کنید"
              autocomplete="current-password"
              class="w-full bg-[#2b2740] text-white border border-gray-500 rounded-lg px-12 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder-gray-400"
            />
            <i
              :class="showPassword ? 'bi-eye' : 'bi-eye-slash'"
              @click="showPassword = !showPassword"
              class="text-gray-400 absolute left-4 top-1/3 -translate-y-1/2 cursor-pointer hover:text-yellow-300 text-xl"
            ></i>
            <p v-if="errors.password" class="text-red-400 text-sm mt-1">
              {{ errors.password }}
            </p>
          </div>

          <p
            v-if="loginError"
            class="text-red-500 text-lg mt-2 text-center p-2 rounded-lg"
          >
            {{ loginError }}
          </p>

          <button
            type="submit"
            class="w-full bg-[#1f1b2f] border border-yellow-500 hover:bg-yellow-500 hover:text-black text-white py-3 rounded-lg font-semibold transition-all duration-300 shadow-md mt-4"
          >
            ورود
          </button>
        </form>
      </div>

      <div class="hidden md:block md:w-1/2">
        <img
          src="@/assets/img/img.jpg"
          alt="login background"
          class="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useLoginForm } from "@/composables/useLoginForm";

const {
  phone, phoneAttrs,
  password, passwordAttrs,
  errors, loginError,
  showPassword, onSubmit
} = useLoginForm();
</script>

<style>
@import url("https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn/Vazirmatn.css");
* { font-family: "Vazirmatn", sans-serif; }
</style>
