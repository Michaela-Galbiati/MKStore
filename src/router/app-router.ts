import {createRouter,createWebHashHistory,RouteRecordRaw} from 'vue-router'
import HomeView from '../views/HomeView.vue'
const routes:Array<RouteRecordRaw>=[
  {path:'/',name:'home',component:HomeView,meta:{title:'Ateliê digital'}},
  {path:'/showroom',name:'showroom',component:()=>import('../views/ShowroomView.vue'),meta:{title:'Showroom'}},
  {path:'/materiais',name:'materials',component:()=>import('../views/MaterialsView.vue'),meta:{title:'Materiais'}},
  {path:'/catalogo',name:'catalog',component:()=>import('../views/CatalogView.vue'),meta:{title:'Catálogo'}},
  {path:'/catalogo/:slug',name:'product',component:()=>import('../views/ProductView.vue'),meta:{title:'Modelo'}},
  {path:'/configurador/:slug',name:'configurator',component:()=>import('../views/ConfiguratorView.vue'),meta:{title:'Configurador'}},
  {path:'/configurador',redirect:'/configurador/essencial'},
  {path:'/carrinho',name:'cart',component:()=>import('../views/CartView.vue'),meta:{title:'Carrinho'}},
  {path:'/checkout-demo',name:'checkout',component:()=>import('../views/CheckoutView.vue'),meta:{title:'Revisar solicitação'}},
  {path:'/pedidos',name:'orders',component:()=>import('../views/AboutView.vue'),meta:{title:'Pedidos'}},
  {path:'/pedidos/:id',name:'order',component:()=>import('../views/OrderView.vue'),meta:{title:'Acompanhamento'}},
  {path:'/about',redirect:'/pedidos'},
  {path:'/sobre',name:'about',component:()=>import('../views/ProjectView.vue'),meta:{title:'Sobre'}},
  {path:'/:pathMatch(.*)*',name:'not-found',component:()=>import('../views/NotFoundView.vue'),meta:{title:'Página não encontrada'}}
]
const router=createRouter({history:createWebHashHistory(process.env.BASE_URL),routes,scrollBehavior(){return {top:0}}})
router.afterEach(to=>{document.title=String(to.meta.title||'Ateliê digital')+' | MK Store'})
export default router
