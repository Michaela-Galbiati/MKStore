<template>
<main id="main" class="shell">
  <header class="section-heading"><router-link to="/carrinho">← Carrinho</router-link><p class="eyebrow">05 / REVISÃO</p><h1>Simule sua solicitação.</h1><p>Esta etapa cria apenas um registro de demonstração no navegador.</p></header>
  <div v-if="atelier.cart.length" class="workspace"><section class="card"><h2>Itens selecionados</h2><dl class="specs"><div v-for="line in atelier.cart" :key="line.id"><dt>{{modelBySlug(line.model).name}} × {{line.quantity}}<br><small>{{Object.values(line.choices).join(' · ')}}</small></dt><dd>{{money(lineTotal(line))}}</dd></div><div><dt>Total ilustrativo</dt><dd>{{money(cartTotal)}}</dd></div></dl></section>
  <aside class="card"><p class="eyebrow">100% DEMONSTRAÇÃO</p><h2>Confirme o registro local.</h2><p>Não solicitamos e-mail, telefone, identidade, endereço ou cartão. Nenhum dado será enviado a uma loja ou servidor.</p><label class="check"><input type="checkbox" v-model="confirmed"> Entendi que esta solicitação é fictícia.</label><button class="primary full" :disabled="!confirmed" @click="submit">Criar pedido de demonstração</button><p v-if="error" class="notice error" role="alert">{{error}}</p></aside></div>
  <div v-else class="card empty"><h2>Não há itens para revisar.</h2><router-link class="primary" to="/catalogo">Voltar ao catálogo</router-link></div>
</main>
</template>
<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {atelier,cartTotal,placeDemoOrder} from '../domain/atelier.js'
import {modelBySlug,money,lineTotal} from '../domain/atelier.mjs'
const router=useRouter(),confirmed=ref(false),error=ref('')
function submit(){if(!confirmed.value)return;try{const order=placeDemoOrder();router.replace('/pedidos/'+order.id)}catch(e){error.value=e.message}}
</script>
