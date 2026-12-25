<template>
<main id="main" class="shell">
  <div v-if="model">
    <header class="section-heading"><router-link :to="'/catalogo/'+model.slug">← {{model.name}}</router-link><p class="eyebrow">03 / CONFIGURADOR</p><h1>Monte seu painel {{model.name}}.</h1><p>Defina madeira, estampa e borda. Veja a composição mudar em tempo real.</p></header>
    <div class="workspace">
      <form class="card" @submit.prevent="submit">
        <fieldset v-for="group in groups" :key="group.key"><legend>{{group.label}}</legend><div class="options">
          <button v-for="option in catalog[group.key]" :key="option.id" type="button" class="option" :aria-pressed="choices[group.key]===option.title" @click="choices[group.key]=option.title"><img :src="art(group.key,option.title)" alt="" loading="lazy"><span>{{option.title}}</span></button>
        </div></fieldset>
        <div class="actions"><label for="quantity">Quantidade</label><input id="quantity" type="number" v-model.number="quantity" min="1" max="12" step="1" required><button type="button" class="secondary" @click="reset">Restaurar opções</button></div>
        <button type="submit" class="primary full">Adicionar ao carrinho · {{money(model.price)}}/peça</button>
        <p v-if="error" class="notice error" role="alert">{{error}}</p>
      </form>
      <aside class="card preview" aria-label="Prévia da composição"><p class="eyebrow">SEU PAINEL</p><h2>Prévia ao vivo</h2><PanelPreview :choices="choices"/><p class="muted">Representação ilustrativa. Sua combinação é guardada neste navegador.</p><div class="actions"><router-link :to="'/catalogo/'+model.slug">Detalhes do modelo</router-link><router-link to="/showroom">Inspiração no showroom</router-link></div></aside>
    </div>
  </div><div v-else class="card"><h1>Modelo não encontrado</h1><router-link to="/catalogo">Voltar ao catálogo</router-link></div>
</main>
</template>
<script setup>
import {computed,ref,watch} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import {catalog,draftFor,resetDraft,addConfiguration} from '../domain/atelier.js'
import {catalogGroups as groups,artwork} from '../domain/store.mjs'
import {modelBySlug,money} from '../domain/atelier.mjs'
import PanelPreview from '../components/atelier/PanelPreview.vue'
const route=useRoute(),router=useRouter(),quantity=ref(1),error=ref('')
const model=computed(()=>modelBySlug(route.params.slug)),choices=computed(()=>model.value?draftFor(model.value.slug):{})
watch(()=>route.params.slug,()=>{quantity.value=1;error.value=''})
const art=(group,title)=>artwork(group,catalog[group],title,process.env.BASE_URL)
function reset(){resetDraft(model.value.slug);quantity.value=1;error.value=''}
function submit(){try{addConfiguration(model.value.slug,choices.value,quantity.value);router.push('/carrinho')}catch(e){error.value=e.message}}
</script>
<style scoped>
fieldset{border:0;margin:0 0 1.6rem;padding:0;min-width:0}legend{margin-bottom:.65rem;font-weight:700}.options{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:.65rem}.option{display:grid;align-content:start;gap:.5rem;text-align:left;padding:.45rem;background:white;border:1px solid var(--line);border-radius:0;font:inherit;font-size:.8rem;color:inherit;cursor:pointer}.option[aria-pressed=true]{border:2px solid var(--accent);padding:calc(.45rem - 1px);box-shadow:0 0 0 2px #b6aa94;background:#f0e8d7}.option img{width:100%;height:70px;object-fit:cover;border-radius:0;border:1px solid var(--line)}#quantity{width:85px}.preview{position:sticky;top:1rem}@media(max-width:760px){.preview{position:static;grid-row:1}}
</style>
