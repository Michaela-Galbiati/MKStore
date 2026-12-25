<template>
<main id="main" class="shell home-shell">
  <section class="premium-hero">
    <div class="hero-copy"><p class="eyebrow light-label"><span></span> MK STORE · DESIGN DE INTERIORES</p><h1>Madeira que<br>transforma <em>espaços.</em></h1><p>Um showroom digital para descobrir texturas, explorar ambientes e criar painéis com a sua assinatura.</p><div class="actions"><router-link class="primary gold" to="/showroom">Explorar showroom <span>↗</span></router-link><router-link class="secondary hero-secondary" to="/catalogo">Ver catálogo</router-link></div><div class="hero-figures"><div><strong>04</strong><span>estilos autorais</span></div><div><strong>33</strong><span>acabamentos</span></div><div><strong>03</strong><span>modelos</span></div></div></div>
    <figure class="hero-photo"><img :src="base+moods[0].image" :alt="moods[0].alt" fetchpriority="high"><figcaption><span>ATMOSFERA 01 / CAFÉ INTENSO</span><span>Referência fotográfica de interiores</span></figcaption></figure>
  </section>
  <div class="signature-strip"><span>ESPAÇOS COM IDENTIDADE</span><span class="signature-divider"></span><span>MATÉRIA · COR · TEXTURA</span><router-link to="/materiais">Conheça os acabamentos ↗</router-link></div>
  <section class="premium-section">
    <div class="section-line"><div><p class="eyebrow">01 / COLEÇÕES</p><h2>Qual é a sua atmosfera?</h2><p>Quatro curadorias de acabamentos para imaginar o seu próximo projeto.</p></div><router-link class="text-arrow" to="/showroom">Ver showroom ↗</router-link></div>
    <div class="mood-strip" tabindex="0" aria-label="Coleções de estilos"><MoodCard v-for="mood in moods" :key="mood.id" :mood="mood"/></div>
  </section>
  <section class="material-feature">
    <figure><img :src="base+'showroom/mineral.webp'" alt="Parede de madeira ripada em corredor arquitetônico" loading="lazy"><figcaption>Referência de materialidade · fotografia licenciada</figcaption></figure>
    <div><p class="eyebrow">02 / O DESIGN ESTÁ NOS DETALHES</p><h2>Mais do que uma peça.<br>Uma composição.</h2><p>Escolha a madeira, uma estampa e a borda. Descubra novos acabamentos em café, nogueira, caramelo e areia, sem abrir mão das opções originais.</p><div class="finish-samples"><img v-for="f in finishes" :key="f" :src="base+f" alt=""></div><router-link class="primary" to="/materiais">Biblioteca de materiais ↗</router-link></div>
  </section>
  <section class="premium-section">
    <div class="section-line"><div><p class="eyebrow">03 / CATÁLOGO</p><h2>Três formas de criar.</h2><p>Escolha a escala e personalize cada detalhe.</p></div><router-link class="text-arrow" to="/catalogo">Todos os modelos ↗</router-link></div>
    <div class="grid three"><article v-for="m in models" :key="m.slug" class="model-card"><PanelPreview :choices="sampleFor(m.slug)" compact/><div class="actions spread"><span class="eyebrow">{{m.size}}</span><span>{{money(m.price)}} <small>simulado</small></span></div><h3>{{m.name}}</h3><p>{{m.description}}</p><router-link class="text-arrow" :to="'/catalogo/'+m.slug">Ver modelo ↗</router-link></article></div>
  </section>
  <section class="cta-feature"><div><p class="eyebrow light-label">O SEU PROJETO COMEÇA AQUI</p><h2>Imagine. Combine.<br>Materialize a ideia.</h2><p>Teste a composição em uma sala, quarto ou escritório e personalize antes de enviar uma solicitação demonstrativa.</p></div><router-link to="/showroom" class="primary gold">Criar composição ↗</router-link></section>
  <p class="notice">Projeto de portfólio. Fotografias são referências de inspiração de terceiros, não instalações MKStore. Modelos e preços são simulados; não há compra, entrega ou pagamento.</p>
</main>
</template>
<script setup>
import PanelPreview from '../components/atelier/PanelPreview.vue'
import MoodCard from '../components/atelier/MoodCard.vue'
import {sampleFor} from '../domain/atelier.js'
import {models,money} from '../domain/atelier.mjs'
import {moods} from '../domain/showroom.mjs'
const base=process.env.BASE_URL
const finishes=['madescura.jpg','madmarron.jpg','linho-areia.svg','borda-caramelo.svg','trama-cacau.svg']
</script>
