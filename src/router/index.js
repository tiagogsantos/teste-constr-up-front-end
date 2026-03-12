import { createRouter, createWebHistory } from 'vue-router'
import ProductList from '../views/ProductList.vue'
import ProductCreate from '../views/ProductCreate.vue'
import ProductEdit from '../views/ProductEdit.vue'

const routes = [
  { path: '/',                      name: 'products',       component: ProductList   },
  { path: '/products/create',       name: 'product-create', component: ProductCreate },
  { path: '/products/:id/edit',     name: 'product-edit',   component: ProductEdit   },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
