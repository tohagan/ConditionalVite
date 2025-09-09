import type { RouteRecordRaw } from 'vue-router';

const app = import.meta.env.VITE_APP;
const routes: RouteRecordRaw[] = [];

if (app === 'app1') {
  routes[0] = {
    path: '/',
    component: () => import('src/layouts/App1Layout.vue'),
    children: [],
  };
} else {
  routes[0] = {
    path: '/',
    component: () => import('src/layouts/App2Layout.vue'),
    children: [],
  };
}

if (app === 'app1') {
  routes[0].children.push({ path: '', component: () => import('pages/AppHome1.vue') });
}

if (app === 'app2') {
  routes[0].children.push({ path: '', component: () => import('pages/AppHome2.vue') });
}

routes.push({
  path: '/:catchAll(.*)*',
  component: () => import('pages/ErrorNotFound.vue'),
});

export default routes;
