// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

// صفحات Auth
const LoginPage = () => import("@/views/auth/LoginView.vue");

// لایوت داشبورد
const DashboardLayout = () => import("@/layouts/DashboardLayout.vue");

// صفحات داشبورد
const HomePage = () => import("@/views/dashboard/HomePage.vue");
const ArticlesPage = () => import("@/views/dashboard/blog/ArticlesPage.vue");
const CategoriesPage = () =>
  import("@/views/dashboard/blog/CategoriesPage.vue");
const CategoryFormPage = () =>
  import("@/views/dashboard/blog/CategoryFormPage.vue");
const BlogServicesPage = () =>
  import("@/views/dashboard/blog/BlogServicesPage.vue");
const ServiceListPage = () =>
  import("@/views/dashboard/services/ServiceListPage.vue");

const routes = [
  // ورود
  {
    path: "/login",
    name: "Login",
    component: LoginPage,
  },

  // داشبورد و مسیرهای داخلی
  {
    path: "/dashboard",
    component: DashboardLayout,
    children: [
      { path: "", name: "DashboardHome", component: HomePage },

      // مقالات
      { path: "blog/articles", name: "Articles", component: ArticlesPage },

      // دسته‌بندی‌ها
      {
        path: "blog/categories",
        name: "Categories",
        component: CategoriesPage,
      },
      {
        path: "blog/categories/create",
        name: "CategoryCreate",
        component: CategoryFormPage,
      },
      {
        path: "blog/categories/:id/edit",
        name: "CategoryEdit",
        component: CategoryFormPage,
        props: true,
      },

      // سرویس‌های وبلاگ
      {
        path: "blog/services",
        name: "BlogServices",
        component: BlogServicesPage,
      },

      // سرویس‌ها
      { path: "services", name: "ServiceList", component: ServiceListPage },
    ],
  },

  // مسیر پیش‌فرض
  { path: "/", redirect: "/login" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
