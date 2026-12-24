<template>
<main id="main" class="shell">
  <section class="hero">
    <div><p class="eyebrow">ATELIÊ DIGITAL · MK STORE</p><h1>Um painel.<br>O seu estilo.</h1><p>Explore três formatos, escolha materiais e veja a sua composição ganhar forma. Do primeiro esboço ao acompanhamento da solicitação.</p><div class="actions"><router-link class="primary" to="/catalogo">Explorar catálogo →</router-link><router-link class="secondary" to="/configurador/essencial">Criar meu painel</router-link></div></div>
    <div class="hero-art"><PanelPreview :choices="choices" compact/><span>MADEIRA · ESTAMPA · COR</span></div>
  </section>
  <section class="section-heading"><p class="eyebrow">01 / A EXPERIÊNCIA</p><h2>Do seu jeito, em quatro etapas.</h2></section>
  <div class="grid four"><article v-for="(step,i) in steps" :key="step.title" class="card step"><span class="number">0{{i+1}}</span><h3>{{step.title}}</h3><p>{{step.copy}}</p><router-link :to="step.to">Explorar →</router-link></article></div>
  <p class="notice">Ambiente de portfólio. Modelos e valores são ilustrativos; nenhuma compra, pagamento ou coleta de dados pessoais.</p>
</main>
</template>
<script setup>
import PanelPreview from '../components/atelier/PanelPreview.vue'
import {catalog} from '../domain/atelier.js'
import {defaultChoices} from '../domain/atelier.mjs'
const choices=defaultChoices(catalog)
const steps=[{title:'Catálogo',copy:'Compare os formatos e escolha o modelo de partida.',to:'/catalogo'},{title:'Personalizar',copy:'Combine texturas, estampas e acabamentos.',to:'/configurador/essencial'},{title:'Meu painel',copy:'Revise as composições no carrinho demonstrativo.',to:'/carrinho'},{title:'Acompanhar',copy:'Confira o histórico das solicitações fictícias.',to:'/pedidos'}]
</script>
