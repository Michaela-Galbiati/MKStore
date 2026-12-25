<template>
  <article class="mood-card">
    <router-link :to="{name:'showroom',query:{estilo:mood.id}}" class="mood-image"><img :src="base+mood.image" :alt="mood.alt" loading="lazy"><span>{{mood.tag}}</span></router-link>
    <div class="mood-content"><div class="actions spread"><h3>{{mood.name}}</h3><span class="swatches" aria-label="Paleta"><i v-for="color in mood.colors" :key="color" :style="{background:color}"></i></span></div><p>{{mood.description}}</p><router-link :to="{name:'showroom',query:{estilo:mood.id}}" class="text-arrow">Experimentar estilo <span>↗</span></router-link></div>
  </article>
</template>
<script setup>
/* global defineProps */
defineProps({mood:{type:Object,required:true}})
const base=process.env.BASE_URL
</script>
