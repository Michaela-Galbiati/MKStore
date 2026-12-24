<template>
<main id="main" class="shell">
  <header class="section-heading"><p class="eyebrow">04 / CARRINHO</p><h1>Suas composições.</h1><p>Confira os modelos, quantidades e valores fictícios antes de solicitar.</p></header>
  <div v-if="atelier.cart.length" class="workspace"><section class="stack"><article v-for="line in atelier.cart" :key="line.id" class="card line"><PanelPreview :choices="line.choices" compact/><div><h2>{{modelBySlug(line.model).name}}</h2><p>{{modelBySlug(line.model).size}} · {{money(modelBySlug(line.model).price)}}/peça</p><p v-for="choice in line.choices" :key="choice" class="muted">{{choice}}</p><div class="actions"><label :for="'qty-'+line.id">Quantidade</label><input :id="'qty-'+line.id" type="number" min="1" max="12" :value="line.quantity" @change="change(line,$event)"><button class="secondary" type="button" @click="remove(line.id)">Remover</button></div><strong>{{money(lineTotal(line))}}</strong></div></article></section>
    <aside class="card"><h2>Resumo demonstrativo</h2><dl class="specs"><div><dt>Peças</dt><dd>{{cartQuantity}}</dd></div><div><dt>Total ilustrativo</dt><dd>{{money(cartTotal)}}</dd></div></dl><p class="muted">Sem pagamento, frete, endereço ou dados pessoais.</p><router-link class="primary full" to="/checkout-demo">Revisar solicitação →</router-link><router-link to="/catalogo">Adicionar outro painel</router-link></aside>
  </div>
  <section v-else class="card empty"><h2>Seu carrinho está vazio.</h2><p>Crie uma combinação de madeira, estampa e cor.</p><router-link class="primary" to="/catalogo">Explorar catálogo</router-link></section>
</main>
</template>
<script setup>
import {atelier,cartTotal,cartQuantity} from '../domain/atelier.js'
import {modelBySlug,money,lineTotal} from '../domain/atelier.mjs'
import PanelPreview from '../components/atelier/PanelPreview.vue'
function change(line,event){const n=Number(event.target.value);if(Number.isInteger(n)&&n>=1&&n<=12)line.quantity=n;event.target.value=line.quantity}
function remove(id){atelier.cart=atelier.cart.filter(x=>x.id!==id)}
</script>
