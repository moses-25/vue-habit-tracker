// import the vue.js router
import { createRouter, createWebHistory } from "vue-router";
// import the pages
import HabitView from "../pages/HabitView.vue";
import AnalyticsView from "../pages/AnalyticsView.vue";

const routes = [
    { path: "/", component: HabitView },
    { path: "/analytics", component: AnalyticsView }
];

const router = createRouter(
    {
    history: createWebHistory(),
    routes,
}
);

export default router;