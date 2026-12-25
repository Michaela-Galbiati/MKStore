<template>
<div class="composition" :class="{compact}">
  <div class="canvas" aria-hidden="true"><div class="panel" :style="{aspectRatio:ratio}"><img :src="art('bordacores')" alt=""><img class="wood" :src="art('madeiras')" alt=""><img class="pattern" :src="art('estampas')" alt=""></div></div>
  <dl v-if="!compact" class="specs"><div v-for="g in groups" :key="g.key"><dt>{{g.label.slice(3)}}</dt><dd>{{choices[g.key]}}</dd></div></dl>
</div>
</template>
<script setup>
/* global defineProps */
import {artwork,catalogGroups as groups} from '../../domain/store.mjs'
import {catalog} from '../../domain/atelier.js'
const props=defineProps({choices:{type:Object,required:true},compact:{type:Boolean,default:false},ratio:{type:String,default:'4 / 3'}})
function art(group){return artwork(group,catalog[group],props.choices[group],process.env.BASE_URL)}
</script>
<style scoped>
.canvas{background:radial-gradient(ellipse at 12% 18%,#f4e7d5,#c8a88b 75%,#ad896e);border-radius:12px;aspect-ratio:4/3;display:grid;place-items:center;margin:.5rem 0 1rem}
.panel{width:72%;position:relative;border-radius:0;overflow:hidden;box-shadow:0 15px 30px #42271945;background:#d2c9b8}
.panel img{position:absolute;object-fit:cover;width:100%;height:100%}.panel .wood{inset:5%;width:90%;height:90%}.panel .pattern{inset:16%;width:68%;height:68%;box-shadow:0 4px 10px #0003}.compact .canvas{margin:0}
</style>
