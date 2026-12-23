<template>
  <main class="shell"><section class="section-heading"><p class="eyebrow">02 / ACOMPANHAMENTO</p><h1>Pedidos</h1><p>Gerencie as solicitações do ambiente demonstrativo.</p></section>
  <div class="card"><div class="toolbar"><h2>Solicitações · {{orders.length}}</h2><button class="secondary" :disabled="loading||busy" @click="load">Atualizar</button></div>
  <p v-if="loading" role="status">Carregando pedidos…</p><p v-if="feedback" :class="['notice',{error:failed}]" :role="failed?'alert':'status'">{{feedback}}</p>
  <p v-if="!loading&&!orders.length&&!failed" class="muted">Nenhum pedido ainda. <router-link to="/">Crie seu primeiro painel.</router-link></p>
  <div v-if="orders.length" class="table-scroll" tabindex="0" aria-label="Tabela de pedidos"><table><thead><tr><th scope="col">ID</th><th scope="col">Cliente</th><th scope="col">Contato</th><th scope="col">Composição</th><th scope="col">Status</th></tr></thead><tbody>
  <tr v-for="order in orders" :key="order.id"><td>#{{order.id}}</td><td>{{order.name}}</td><td>{{order.email}}<br>{{order.telefone}}</td><td>{{order.madeiras}}<br>{{order.estampas}}<br>{{order.bordacores}}</td><td><select :value="order.status" :aria-label="'Status do pedido '+order.id" :disabled="busy" @change="update(order,$event)"><option v-for="status in statuses" :key="status">{{status}}</option></select></td></tr>
  </tbody></table></div><p class="muted note">Para cancelar, selecione “Cancelado”. O registro permanece disponível.</p></div></main>
</template>
<script>
import {statuses} from '../domain/store.mjs'
import {repository} from '../domain/repository'
export default {name:'AboutView',data(){return {orders:[],statuses,loading:true,busy:false,feedback:'',failed:false}},mounted(){this.load()},methods:{
async load(){this.loading=true;this.failed=false;this.feedback='';try{this.orders=await repository.list()}catch{this.failed=true;this.feedback='Não foi possível consultar os pedidos.'}finally{this.loading=false}},
async update(order,event){if(this.busy)return;this.busy=true;this.failed=false;this.feedback='';try{const updated=await repository.update(order.id,event.target.value);order.status=updated.status;this.feedback='Pedido nº '+order.id+' atualizado.'}catch{event.target.value=order.status;this.failed=true;this.feedback='Não foi possível atualizar o status.'}finally{this.busy=false}}
}}
</script>
<style scoped>
.toolbar{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}.table-scroll{overflow:auto;margin-top:1.5rem}table{width:100%;border-collapse:collapse;text-align:left;min-width:650px;font-size:.9rem}th,td{border-bottom:1px solid var(--line);padding:.9rem .75rem;vertical-align:top}th{color:var(--muted);background:#f5f6f2}.note{margin-top:1rem}
</style>
