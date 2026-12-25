<template>
<main id="main" class="shell">
  <header class="section-heading"><p class="eyebrow">01 / CATÁLOGO</p><h1>O formato da sua ideia.</h1><p>Três formatos complementares, 33 acabamentos e infinitas possibilidades de estilo.</p></header>
  <div class="catalog-intro"><router-link class="text-arrow" to="/showroom">Experimente os ambientes ↗</router-link><router-link class="text-arrow" to="/materiais">Explore materiais ↗</router-link></div><div class="grid three"><article v-for="model in models" :key="model.slug" class="card product">
    <PanelPreview :choices="sampleFor(model.slug)" compact/><div class="actions spread"><span class="pill">{{model.size}}</span><strong>{{money(model.price)}}</strong></div><h2>{{model.name}}</h2><p>{{model.description}}</p>
    <router-link class="primary" :to="'/catalogo/'+model.slug">Detalhes do modelo</router-link><router-link class="secondary" :to="'/configurador/'+model.slug">Personalizar</router-link>
  </article></div><p class="notice">Dimensões e valores são exemplos para a simulação, não ofertas comerciais.</p>
</main>
</template>
<script setup>
import PanelPreview from '../components/atelier/PanelPreview.vue'
import {models,money} from '../domain/atelier.mjs'
import {sampleFor} from '../domain/atelier.js'
</script>
