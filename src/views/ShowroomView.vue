<template>
<main id="main" class="shell showroom-shell">
  <header class="section-heading"><p class="eyebrow">SHOWROOM / ATELIÊ DE ATMOSFERAS</p><h1>Visualize antes de escolher.</h1><p>Experimente quatro curadorias, três ambientes e três proporções. A visualização é um estudo de composição, não uma instalação real nem representação em escala.</p></header>
  <div class="showroom-grid">
    <section class="room-side"><RoomVisual :room="room" :choices="selected.choices" :model="model" :wall="wall"/><div class="actions spread showroom-caption"><div><p class="eyebrow">PRÉVIA COMPOSIÇÃO</p><h2>{{selected.name}} · {{roomName}}</h2></div><span class="pill">{{modelInfo.size}}</span></div><p class="muted">As texturas correspondem às opções do configurador. Cores e proporções de cena são ilustrativas.</p></section>
    <section class="card showroom-controls"><p class="eyebrow">01 / CURADORIA</p><h2>Selecione a atmosfera</h2><div class="mood-pickers"><button v-for="m in moods" :key="m.id" type="button" class="mood-choice" :aria-pressed="m.id===selected.id" @click="selectMood(m)"><span class="swatches"><i v-for="color in m.colors" :key="color" :style="{background:color}"></i></span><span>{{m.name}}</span></button></div><p class="muted">{{selected.description}}</p><p class="eyebrow">02 / AMBIENTE</p><div class="room-options"><button v-for="r in rooms" :key="r.id" type="button" class="secondary" :aria-pressed="r.id===room" @click="room=r.id">{{r.name}}</button></div><p class="eyebrow">03 / MODELO</p><label>Dimensão<select v-model="model" aria-label="Modelo do painel"><option v-for="m in models" :key="m.slug" :value="m.slug">{{m.name}} · {{m.size}}</option></select></label><label>Tom da parede<select v-model="wall" aria-label="Tom da parede"><option value="#cbb49c">Areia</option><option value="#b58b64">Caramelo</option><option value="#79523a">Café</option><option value="#e4d6ca">Linho</option></select></label><dl class="specs"><div v-for="(value,key) in selected.choices" :key="key"><dt>{{groupNames[key]}}</dt><dd>{{value}}</dd></div><div><dt>Preço demonstrativo</dt><dd>{{money(modelInfo.price)}}</dd></div></dl><button type="button" class="primary full" @click="usePreset">Usar combinação no configurador ↗</button><small class="muted">Ao usar o estilo, o rascunho desse modelo será substituído pela combinação escolhida.</small><p v-if="message" class="notice" role="status">{{message}}</p></section>
  </div>
  <section class="premium-section"><div class="section-line"><div><p class="eyebrow">REFERÊNCIAS VISUAIS</p><h2>Inspire-se pela materialidade.</h2></div></div><div class="mood-strip"><MoodCard v-for="m in moods" :key="m.id" :mood="m"/></div><p class="notice">Fotografias licenciadas de ambientes de terceiros, usadas exclusivamente como inspiração. <router-link to="/sobre">Autoria e licenças.</router-link></p></section>
</main>
</template>
<script setup>
import {computed,ref,watch} from 'vue'
import {useRouter,useRoute} from 'vue-router'
import {moods,moodsById,rooms,roomById,presetFor} from '../domain/showroom.mjs'
import {models,modelBySlug,money} from '../domain/atelier.mjs'
import {atelier,catalog} from '../domain/atelier.js'
import MoodCard from '../components/atelier/MoodCard.vue'
import RoomVisual from '../components/atelier/RoomVisual.vue'
const route=useRoute(),router=useRouter()
const selected=ref(moodsById(route.query.estilo)||moods[0]),room=ref('sala'),model=ref(selected.value.model),wall=ref('#cbb49c'),message=ref('')
const roomName=computed(()=>roomById(room.value)?.name),modelInfo=computed(()=>modelBySlug(model.value))
const groupNames={madeiras:'Madeira',estampas:'Estampa',bordacores:'Borda'}
function selectMood(m){selected.value=m;model.value=m.model;wall.value=({cafe:"#79523a",caramelo:"#b58b64",natural:"#e4d6ca",mineral:"#cbb49c"}[m.id]);router.replace({name:'showroom',query:{estilo:m.id}})}
watch(()=>route.query.estilo,id=>{const m=moodsById(id);if(m&&m.id!==selected.value.id){selected.value=m;model.value=m.model;wall.value=({cafe:"#79523a",caramelo:"#b58b64",natural:"#e4d6ca",mineral:"#cbb49c"}[m.id])}})
function usePreset(){try{atelier.drafts[model.value]=presetFor(selected.value.id,model.value,catalog);router.push('/configurador/'+model.value)}catch(e){message.value=e.message}}
</script>
