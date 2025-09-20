export default [
  {
    title: "خانه",
    icon: "bi bi-house",
    route: "/dashboard",
    exact: true,
  },
  {
    title: "بلاگ",
    icon: "bi bi-journal-text",
    children: [
      { title: "مقالات", route: "/dashboard/blog/articles" },
      { title: "دسته‌بندی", route: "/dashboard/blog/categories" },
      { title: "خدمات", route: "/dashboard/blog/services" },
    ],
  },
  {
    title: "سرویس‌ها",
    icon: "bi bi-bar-chart",
    route: "/dashboard/services",
  },
];
