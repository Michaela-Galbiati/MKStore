<template>
<main id="main" class="shell">
  <header class="section-heading"><p class="eyebrow">06 / HISTÓRICO</p><h1>Pedidos demonstrativos.</h1><p>Acompanhe solicitações fictícias e seus estados, guardados neste navegador.</p></header>
  <div class="card">
    <div class="actions spread"><h2>Solicitações · {{orders.length}}</h2><label for="filter">Status <select id="filter" v-model="filter"><option value="">Todos</option><option v-for="s in statuses" :key="s">{{s}}</option></select></label></div>
    <div v-if="orders.length" class="stack"><article class="order-row" v-for="order in orders" :key="order.id"><div><h3>Pedido #{{order.id}}</h3><p class="muted">{{order.lines.reduce((n,l)=>n+l.quantity,0)}} peça(s) · {{money(total(order.lines))}} ilustrativos</p></div><span class="pill">{{order.status}}</span><router-link class="secondary" :to="'/pedidos/'+order.id">Acompanhar pedido →</router-link></article></div>
    <div v-else class="empty"><p>{{filter?'Não há pedidos neste status.':'Nenhuma solicitação ainda.'}}</p><router-link class="primary" to="/catalogo">Criar painel</router-link></div>
  </div>
</main>
</template>
<script setup>
import {computed,ref} from 'vue'
import {atelier} from '../domain/atelier.js'
import {money,total} from '../domain/atelier.mjs'
import {statuses} from '../domain/store.mjs'
const filter=ref('')
const orders=computed(()=>[...atelier.orders].reverse().filter(o=>!filter.value||o.status===filter.value))
</script>
