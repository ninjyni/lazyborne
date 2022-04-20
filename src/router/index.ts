import { createRouter, createWebHistory } from "vue-router";
import TurnOrder from "../components/TurnOrder.vue";
import Setup from "../components/setup/Setup.vue";

const routes = [
  {
    path: "/",
    redirect: "/setup"
  },
  {
    path: "/turn-order",
    name: "turn-order",
    component: TurnOrder
  },
  {
    path: "/setup",
    name: "setup",
    component: Setup
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
