<template>
<main id="main" class="shell">
  <header class="section-heading"><p class="eyebrow">BIBLIOTECA DE MATERIAIS</p><h1>Observe a matéria de perto.</h1><p>Explore 33 acabamentos: veios, estampas e cores. Abra a amostra para ampliar o detalhe.</p></header>
  <div class="material-toolbar"><button v-for="g in tabs" :key="g.key" type="button" class="secondary" :aria-pressed="active===g.key" @click="active=g.key">{{g.name}}</button><span>{{filtered.length}} amostras</span></div>
  <div class="material-grid"><button type="button" class="material-tile" v-for="item in filtered" :key="item.group+'-'+item.id" @click="open(item)"><img :src="item.src" :alt="item.title" loading="lazy"><span><b>{{item.title}}</b><small>{{item.groupName}}</small><span aria-hidden="true">↗</span></span></button></div>
  <dialog ref="dialog" class="material-dialog" @close="onClose" aria-labelledby="material-title"><div v-if="current"><div class="actions spread"><h2 id="material-title">{{current.title}}</h2><button type="button" class="secondary" @click="close" aria-label="Fechar amostra">✕</button></div><img :src="current.src" :alt="current.title"><p>Imagem ilustrativa da textura e acabamento. A aparência pode variar na aplicação física.</p><router-link class="primary" @click="close" to="/configurador/essencial">Criar com materiais ↗</router-link></div></dialog>
  <p class="notice">As imagens de acabamento são amostras digitais, não garantias de cor ou dimensões físicas.</p>
</main>
</template>
<script setup>
import {computed,ref,nextTick} from 'vue'
import {catalog} from '../domain/atelier.js'
import {catalogGroups,artwork} from '../domain/store.mjs'
const tabs=[{key:'all',name:'Todos'},{key:'madeiras',name:'Madeiras'},{key:'estampas',name:'Estampas'},{key:'bordacores',name:'Bordas'}]
const all=catalogGroups.flatMap(group=>catalog[group.key].map(item=>({...item,group:group.key,groupName:group.label.slice(3),src:artwork(group.key,catalog[group.key],item.title,process.env.BASE_URL)})))
const active=ref('all'),filtered=computed(()=>all.filter(x=>active.value==='all'||x.group===active.value)),current=ref(null),dialog=ref(null)
let previous=null
async function open(item){previous=document.activeElement;current.value=item;await nextTick();dialog.value.showModal()}
function close(){dialog.value?.close()}
function onClose(){previous?.focus();current.value=null}
</script>
