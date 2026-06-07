import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ConsultaCepView from '../views/ConsultaCepView.vue'
import JogadoresView from '../views/JogadoresView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path:"/jogadores",
    name:"jogadores",
    component: JogadoresView
  },
  {
    path:"/cep",
    name:"cep",
    component: ConsultaCepView
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
