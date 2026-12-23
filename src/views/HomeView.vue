<template>
  <main class="shell">
    <header class="hero"><p class="eyebrow">MK STORE / ATELIÊ DIGITAL</p><h1>Um painel.<br>O seu estilo.</h1><p>Combine texturas, estampas e cores para criar uma peça que tenha a sua personalidade.</p><button class="primary" type="button" @click="start">Começar a personalizar</button></header>
    <section id="configurador" class="section-heading"><p class="eyebrow">01 / CONFIGURAÇÃO</p><h2>Monte seu painel</h2><p>Escolha as opções e acompanhe a composição em tempo real.</p></section>
    <p v-if="loading" role="status">Carregando catálogo…</p>
    <div v-else-if="catalogError" class="notice error" role="alert">{{catalogError}} <button class="secondary" @click="load">Tentar novamente</button></div>
    <div v-else class="workspace">
      <form class="card" @submit.prevent="submit">
        <fieldset v-for="group in groups" :key="group.key"><legend>{{group.label}}</legend>
          <div class="options"><button v-for="option in catalog[group.key]" :key="option.id" type="button" class="option" :aria-pressed="form[group.key]===option.title" @click="form[group.key]=option.title"><img :src="art(group.key,option.title)" alt="" loading="lazy"><span>{{option.title}}</span></button></div>
        </fieldset>
        <h3>Dados para o pedido</h3><p class="muted">Demonstração: use exclusivamente dados fictícios.</p>
        <label for="nome">Nome</label><input id="nome" v-model="form.name" autocomplete="off" required placeholder="Cliente demonstração">
        <label for="email">E-mail</label><input id="email" v-model="form.email" autocomplete="off" required type="email" placeholder="cliente@example.com">
        <label for="telefone">Telefone (com DDD)</label><input id="telefone" v-model="form.telefone" autocomplete="off" required type="tel" placeholder="(00) 00000-0000">
        <button class="primary submit" type="submit" :disabled="submitting">{{submitting?'Enviando…':'Solicitar painel'}}</button>
        <p v-if="feedback" :class="['notice',{error:failed}]" :role="failed?'alert':'status'">{{feedback}}</p>
      </form>
      <aside class="preview card" aria-label="Prévia da composição"><p class="eyebrow">SEU PAINEL</p><h3>Prévia ao vivo</h3>
        <div class="canvas"><div class="panel"><img :src="art('bordacores')" alt=""><img class="wood" :src="art('madeiras')" alt=""><img class="pattern" :src="art('estampas')" alt=""></div></div>
        <dl><div v-for="group in groups" :key="group.key"><dt>{{group.label.slice(3)}}</dt><dd>{{form[group.key]}}</dd></div></dl><p class="muted">Representação ilustrativa da combinação escolhida.</p>
      </aside>
    </div>
  </main>
</template>
<script>
import {artwork,makeOrder,catalogGroups} from '../domain/store.mjs'
import {repository} from '../domain/repository'
export default {
  name:'HomeView',
  data(){return {groups:catalogGroups,catalog:{},form:{name:'',email:'',telefone:'',madeiras:'',estampas:'',bordacores:''},loading:true,catalogError:'',submitting:false,feedback:'',failed:false}},
  mounted(){this.load()},
  methods:{
    start(){document.getElementById("configurador").scrollIntoView()},
    art(group,title=this.form[group]){return artwork(group,this.catalog[group],title,process.env.BASE_URL)},
    async load(){this.loading=true;this.catalogError='';try{this.catalog=await repository.catalog();for(const {key} of this.groups){this.form[key]=this.catalog[key][0].title}}catch{this.catalogError='Não foi possível carregar o catálogo.'}finally{this.loading=false}},
    async submit(){if(this.submitting)return;this.submitting=true;this.feedback='';this.failed=false;try{const saved=await repository.create(makeOrder(this.form,this.catalog));this.feedback='Pedido nº '+saved.id+' solicitado com sucesso!';Object.assign(this.form,{name:'',email:'',telefone:''})}catch(error){this.failed=true;this.feedback=error.message||'Não foi possível enviar o pedido.'}finally{this.submitting=false}}
  }
}
</script>
<style scoped>
.hero{min-height:340px;border-radius:24px;padding:clamp(1.5rem,6vw,4rem);color:white;background:linear-gradient(90deg,#19251df5,#19251d85),url('../assets/imgprinc.jpg') center/cover;display:grid;justify-items:start;align-content:center;gap:1rem}.hero h1{font:600 clamp(2.8rem,7vw,5.2rem)/1.03 Georgia,serif;margin:0}.hero p{max-width:420px}.hero .eyebrow{color:#e3d5bc}.hero .primary{background:#e9cf9c;color:#26332b}.workspace{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:1.25rem;align-items:start}.preview{position:sticky;top:1rem}.canvas{background:#ece8de;border-radius:14px;aspect-ratio:4/3;display:grid;place-items:center;margin:1rem 0}.panel{width:78%;aspect-ratio:4/3;position:relative;border-radius:4px;overflow:hidden;box-shadow:0 12px 25px #0003;background:#d2c9b8}.panel img{position:absolute;object-fit:cover;width:100%;height:100%}.panel .wood{inset:5%;width:90%;height:90%}.panel .pattern{inset:16%;width:68%;height:68%;box-shadow:0 4px 10px #0003}dl{margin:1rem 0}dl div{display:flex;justify-content:space-between;gap:.75rem;padding:.65rem 0;border-bottom:1px solid var(--line)}dt{color:var(--muted)}dd{margin:0;text-align:right;font-weight:600}form label{display:block;margin:.8rem 0 .3rem;font-weight:600}form input{width:100%}.submit{margin-top:1rem;width:100%}fieldset{border:0;margin:0 0 1.7rem;padding:0;min-width:0}legend{margin-bottom:.65rem;font-weight:700;font-size:1.05rem}.options{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:.6rem}.option{display:grid;align-content:start;gap:.45rem;text-align:left;padding:.45rem;background:white;border:1px solid var(--line);border-radius:10px;font:inherit;font-size:.78rem;min-width:0;color:inherit;cursor:pointer}.option[aria-pressed=true]{border:2px solid var(--accent);padding:calc(.45rem - 1px);box-shadow:0 0 0 2px #c7e2d5;background:#f0faf5}.option img{width:100%;height:54px;object-fit:cover;border-radius:6px;border:1px solid var(--line)}@media(max-width:760px){.workspace{grid-template-columns:1fr}.preview{position:static;grid-row:1}}
</style>
