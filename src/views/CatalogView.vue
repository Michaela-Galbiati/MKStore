<template>
<main id="main" class="shell">
  <header class="section-heading"><p class="eyebrow">01 / CATÁLOGO</p><h1>Escolha seu formato.</h1><p>Três opções ilustrativas, todas personalizáveis em madeira, estampa e borda.</p></header>
  <div class="grid three"><article v-for="model in models" :key="model.slug" class="card product">
    <PanelPreview :choices="choices" compact/><div class="actions spread"><span class="pill">{{model.size}}</span><strong>{{money(model.price)}}</strong></div><h2>{{model.name}}</h2><p>{{model.description}}</p>
    <router-link class="primary" :to="'/catalogo/'+model.slug">Detalhes do modelo</router-link><router-link class="secondary" :to="'/configurador/'+model.slug">Personalizar</router-link>
  </article></div><p class="notice">Dimensões e valores são exemplos para a simulação, não ofertas comerciais.</p>
</main>
</template>
<script setup>
import PanelPreview from '../components/atelier/PanelPreview.vue'
import {models,money,defaultChoices} from '../domain/atelier.mjs'
import {catalog} from '../domain/atelier.js'
const choices=defaultChoices(catalog)
</script>
