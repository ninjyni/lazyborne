
import Vue from "vue";
import VueRouter from "vue-router";
import TurnOrder from "../components/TurnOrder.vue"
import Setup from "../components/Setup.vue"

Vue.use(VueRouter);
const routes = [
  {
    path: '/',
    redirect: '/setup'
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
  },
]

const router = new VueRouter ({
  mode: "history",
  routes
})

export default router
