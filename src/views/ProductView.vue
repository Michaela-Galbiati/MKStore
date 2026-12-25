<template>
<main id="main" class="shell">
  <div v-if="model"><header class="section-heading"><router-link to="/catalogo">← Catálogo</router-link><p class="eyebrow">02 / MODELO</p><h1>Painel {{model.name}}</h1><p>{{model.description}}</p></header>
    <div class="workspace"><article class="card"><PanelPreview :choices="choices"/><p class="muted">Prévia ilustrativa com a combinação de inspiração deste modelo.</p></article><article class="card"><div class="actions spread"><span class="pill">{{model.size}}</span><strong class="amount">{{money(model.price)}}</strong></div><h2>Uma base para criar.</h2><p>Combine 10 madeiras, 11 estampas e 12 cores de borda. O modelo escolhido acompanha sua composição pelo configurador e carrinho.</p><dl class="specs"><div><dt>Modelo</dt><dd>{{model.name}}</dd></div><div><dt>Dimensão ilustrativa</dt><dd>{{model.size}}</dd></div><div><dt>Valor ilustrativo por peça</dt><dd>{{money(model.price)}}</dd></div></dl><router-link class="primary" :to="'/configurador/'+model.slug">Personalizar este modelo →</router-link><router-link class="text-arrow" to="/showroom">Experimentar em um ambiente ↗</router-link></article></div>
  </div><div v-else class="card"><h1>Modelo não encontrado</h1><router-link to="/catalogo">Voltar ao catálogo</router-link></div>
</main>
</template>
<script setup>
import {computed} from 'vue'
import {useRoute} from 'vue-router'
import {modelBySlug,money} from '../domain/atelier.mjs'
import {sampleFor} from '../domain/atelier.js'
import PanelPreview from '../components/atelier/PanelPreview.vue'
const route=useRoute(),model=computed(()=>modelBySlug(route.params.slug)),choices=computed(()=>sampleFor(model.value?.slug))
</script>
