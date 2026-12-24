<template>
<main id="main" class="shell">
<div v-if="order"><header class="section-heading"><router-link to="/pedidos">← Todos os pedidos</router-link><p class="eyebrow">07 / ACOMPANHAMENTO</p><h1>Pedido #{{order.id}}</h1><p>Solicitação fictícia registrada neste navegador.</p></header>
<div class="workspace"><section class="stack"><article v-for="(line,index) in order.lines" :key="index" class="card line"><PanelPreview :choices="line.choices" compact/><div><h2>{{modelBySlug(line.model).name}} × {{line.quantity}}</h2><p v-for="choice in line.choices" :key="choice">{{choice}}</p><strong>{{money(lineTotal(line))}}</strong></div></article></section>
<aside class="card"><p class="eyebrow">ESTADO ATUAL</p><h2>{{order.status}}</h2><p>Total ilustrativo: {{money(total(order.lines))}}</p><label for="order-status">Simular alteração de status</label><select id="order-status" :value="order.status" @change="setStatus(order.id,$event.target.value)"><option v-for="status in statuses" :key="status">{{status}}</option></select><h3>Histórico</h3><ol class="timeline"><li v-for="(status,i) in order.history" :key="i">{{status}}</li></ol><p class="muted">Cancelar mantém o registro disponível. Nenhuma operação ocorre fora do navegador.</p></aside></div>
</div><section v-else class="card empty"><h1>Pedido não encontrado</h1><router-link to="/pedidos">Voltar aos pedidos</router-link></section>
</main>
</template>
<script setup>
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import {atelier,setStatus} from '../domain/atelier.js'
import {statuses} from '../domain/store.mjs'
import {modelBySlug,money,total,lineTotal} from '../domain/atelier.mjs'
import PanelPreview from '../components/atelier/PanelPreview.vue'
const route=useRoute(),order=computed(()=>atelier.orders.find(o=>String(o.id)===route.params.id))
</script>
