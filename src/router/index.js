import { createRouter, createWebHistory } from "vue-router";
import Home from "../components/views/home.vue";
import About from "../components/views/about.vue";
import Contact from "../components/views/contact.vue";
import Photos from "../components/views/photos.vue";
import Videos from "../components/views/videos.vue";
import Kigali from "../components/views/kigali.vue";
import Nothern from "../components/views/nothern.vue";
import Eastern from "../components/views/eastern.vue";
import Western from "../components/views/western.vue";
import Southern from "../components/views/southern.vue";
import Service from "../components/views/service.vue";
import Login from "../components/views/login.vue";
import Register from "../components/views/register.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/about",
    name: "About",
    component: About,
  },
  {
    path: "/contact",
    name: "Contact",
    component: Contact,
  },
  {
    path: "/photos",
    name: "Photos",
    component: Photos,
  },
  {
    path: "/videos",
    name: "Videos",
    component: Videos,
  },
  {
    path: "/kigali",
    name: "Kigali",
    component: Kigali,
  },
  {
    path: "/northern",
    name: "Northern Province",
    component: Nothern,
  },
  {
    path: "/eastern",
    name: "Eastern Province",
    component: Eastern,
  },
  {
    path: "/western",
    name: "Western Province",
    component: Western,
  },
  {
    path: "/southern",
    name: "Southern Province",
    component: Southern,
  }
  ,
  {
    path: "/service",
    name: "Service",
    component: Service,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path:"/register",
    name:"Register",
    component: Register,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;