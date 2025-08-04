import { createWebHistory, createRouter } from "vue-router";
import Home from "../pages/Home.vue";
import Contact from "../pages/Contact.vue";

const routes = [
  { path: "/", redirect: "/home" },
  { path: "/home", component: Home },
  { path: "/Contact", component: Contact },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
