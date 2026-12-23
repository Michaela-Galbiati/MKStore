<template>
  <header class="topbar">
    <div class="nav-inner">
      <router-link class="brand" to="/"><span class="mark">MK</span> MK<span class="light">STORE</span></router-link>
      <nav aria-label="Menu principal"><router-link to="/">Personalizar</router-link><router-link to="/about">Pedidos</router-link></nav>
    </div>
  </header>
  <router-view />
  <footer class="footer"><strong>MK STORE</strong><span>Projeto de portfólio · Ambiente demonstrativo</span></footer>
</template>
<script>export default {name:'App'}</script>
<style>
:root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#26332b;background:#f8f7f2;--accent:#245a43;--line:#dce0d8;--muted:#5b675c}*{box-sizing:border-box}body{margin:0}h1,h2,h3,p{margin:0 0 .65rem}h2,h3{font-weight:650}button,input,select{font:inherit}input,select{border:1px solid #98a89c;color:inherit;background:#fff;border-radius:8px;padding:.7rem .8rem}a{color:var(--accent)}:focus-visible{outline:3px solid #ad7831;outline-offset:3px}button:disabled{opacity:.65;cursor:wait}.topbar{border-bottom:1px solid var(--line);background:white}.nav-inner,.shell{max-width:1200px;margin:auto;padding:1.2rem clamp(1rem,4vw,2rem)}.nav-inner{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.75rem}.brand{display:flex;align-items:center;gap:.3rem;color:#26332b;font-weight:800;text-decoration:none;letter-spacing:.08em}.mark{background:var(--accent);color:white;border-radius:8px;padding:.55rem;font-size:.8rem}.light{font-weight:400}nav{display:flex;gap:.4rem;flex-wrap:wrap}nav a{color:var(--muted);font-size:.9rem;padding:.65rem .8rem;border-radius:8px;text-decoration:none;font-weight:600}nav .router-link-exact-active{color:var(--accent);background:#e7eee7}.section-heading{padding:2rem 0 1rem}.section-heading h1,.section-heading h2{font:600 clamp(2rem,4vw,3rem)/1.15 Georgia,serif}.section-heading>p,.muted{color:var(--muted)}.eyebrow{font-size:.75rem;letter-spacing:.15em;font-weight:800;color:var(--accent)}.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:clamp(1rem,3vw,1.6rem)}.primary,.secondary{background:var(--accent);color:white;border:1px solid var(--accent);border-radius:8px;padding:.8rem 1.1rem;font:inherit;font-weight:650;text-decoration:none;cursor:pointer}.secondary{color:var(--accent);background:white;padding:.5rem .8rem}.notice{background:#e6f1e9;padding:.9rem;border:1px solid #a6cdb2;border-radius:8px;margin:1rem 0 0}.notice.error{color:#792b21;background:#fff0e9;border-color:#e6a795}.footer{border-top:1px solid var(--line);margin-top:2rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:.5rem;padding:1.5rem max(1rem,calc((100vw - 1136px)/2));color:var(--muted);font-size:.85rem}
</style>
