<template>
  <b-navbar
    variant="light"
    class="bg-white p-4 border-b border-gray-200 shadow-sm justify-between"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      class="w-7 h-7 cursor-pointer hover:text-blue-500 transition-colors"
      @click="$emit('toggle-fullscreen')"
      title="تمام صفحه"
    >
      <path
        d="M3.75 3.75h5.5a.75.75 0 0 1 0 1.5H5.56l3.72 3.72a.75.75 0 0 1-1.06 1.06L4.5 6.31v3.69a.75.75 0 0 1-1.5 0v-5.5a.75.75 0 0 1 .75-.75zm16.5 0a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.31l-3.72 3.72a.75.75 0 0 1-1.06-1.06L18.44 5.25h-3.69a.75.75 0 0 1 0-1.5h5.5zm-16.5 16.5a.75.75 0 0 1-.75-.75v-5.5a.75.75 0 0 1 1.5 0v3.69l3.72-3.72a.75.75 0 0 1 1.06 1.06L5.56 18.75h3.69a.75.75 0 0 1 0 1.5h-5.5zm16.5 0h-5.5a.75.75 0 0 1 0-1.5h3.69l-3.72-3.72a.75.75 0 0 1 1.06-1.06l3.72 3.72v-3.69a.75.75 0 0 1 1.5 0v5.5a.75.75 0 0 1-.75.75z"
      />
    </svg>

    <b-navbar-nav class="flex items-center gap-4">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        class="w-7 h-7 cursor-pointer hover:text-red-500 transition-colors"
        @click="$emit('logout')"
        title="خروج"
      >
        <path
          fill-rule="evenodd"
          d="M7.5 3.75A5.25 5.25 0 0 0 2.25 9v6A5.25 5.25 0 0 0 7.5 20.25h6.75a.75.75 0 0 0 0-1.5H7.5a3.75 3.75 0 0 1-3.75-3.75V9A3.75 3.75 0 0 1 7.5 5.25h6.75a.75.75 0 0 0 0-1.5H7.5Zm8.03 4.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H10.5a.75.75 0 0 1 0-1.5h7.5l-2.47-2.47a.75.75 0 0 1 0-1.06Z"
          clip-rule="evenodd"
        />
      </svg>
    </b-navbar-nav>
  </b-navbar>
</template>
