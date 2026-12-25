<template>
<main id="main" class="shell"><header class="section-heading"><p class="eyebrow">SOBRE / ATELIÊ DIGITAL</p><h1>O design começa com uma ideia.</h1><p>MK Store é um projeto de portfólio de Michaela Galbiati sobre design de interiores, personalização e pedidos demonstrativos.</p></header>
<div class="grid three"><article class="card"><h2>Showroom</h2><p>Quatro atmosferas, três ambientes de visualização e três modelos de painel. Explore 33 opções de acabamento e crie uma composição.</p></article><article class="card"><h2>Privacidade</h2><p>O carrinho, os rascunhos e os pedidos são guardados localmente. Não há login, coleta de informações pessoais ou envio de dados.</p></article><article class="card"><h2>Limites</h2><p>Não há produto real, venda, frete ou pagamento. Dimensões, preços e status são exemplos. As cenas de ambiente são ilustrativas, sem escala real.</p></article></div>
<section class="premium-section"><p class="eyebrow">REFERÊNCIAS DE INTERIORES</p><h2>Créditos fotográficos</h2><p>As fotografias mostram espaços de terceiros e são usadas como referências de inspiração; não representam trabalhos, produtos ou clientes da MKStore. Versões redimensionadas e convertidas em WebP.</p><div class="grid two photo-credits"><article v-for="m in moods" class="card credit-card" :key="m.id"><img :src="base+m.image" :alt="m.alt" loading="lazy"><div><h3>{{m.name}}</h3><p>{{m.author}} · <a :href="m.source" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> · <a :href="m.licenseUrl" target="_blank" rel="noopener noreferrer">{{m.license}}</a></p></div></article></div></section><div class="actions"><router-link class="primary" to="/showroom">Explorar showroom</router-link></div>
</main>
</template>
<script setup>
import {moods} from '../domain/showroom.mjs'
const base=process.env.BASE_URL
</script>
