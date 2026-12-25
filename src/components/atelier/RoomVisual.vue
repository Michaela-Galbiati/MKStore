<template>
  <div class="room-visual" :class="'room-'+room" :style="{'--wall':wall,'--panel-size':size}">
    <div class="room-shadow"></div>
    <div class="room-wall"></div>
    <div class="room-frame"><PanelPreview :choices="choices" compact/></div>
    <div class="room-furniture"><span class="furniture-top"></span><span class="furniture-base"></span><span class="furniture-detail"></span></div>
    <div class="room-floor"></div>
    <span class="visual-stamp">ESTUDO DE COMPOSIÇÃO · NÃO É ESCALA REAL</span>
  </div>
</template>
<script setup>
/* global defineProps */
import {computed} from 'vue'
import PanelPreview from './PanelPreview.vue'
const props=defineProps({room:{type:String,default:'sala'},choices:{type:Object,required:true},model:{type:String,default:'classico'},wall:{type:String,default:'#cbb49c'}})
const size=computed(()=>({essencial:'23%',classico:'31%',colecao:'39%'}[props.model]||'31%'))
</script>
<style scoped>
.room-visual{position:relative;isolation:isolate;aspect-ratio:1.42;overflow:hidden;background:linear-gradient(105deg,#2d1b13,var(--wall) 40%,#e4c5a0 96%);border:1px solid var(--line);border-radius:18px}
.room-wall{position:absolute;inset:0 0 25%;background:linear-gradient(117deg,#24150d40,transparent 62%,#f9e4c933);z-index:-1}
.room-shadow{position:absolute;width:70%;height:93%;top:0;right:-20%;background:linear-gradient(130deg,#fff8e866,transparent 60%);filter:blur(9px);transform:skewX(-20deg);z-index:-1}
.room-floor{position:absolute;inset:76% 0 0;background:repeating-linear-gradient(93deg,#6a3f2a 0 44px,#7a4e34 45px 48px,#8e5c3b 49px 94px);z-index:-1;box-shadow:inset 0 16px 35px #2d190b55}
.room-frame{position:absolute;width:var(--panel-size);top:12%;left:50%;transform:translateX(-50%);transition:width .4s ease;filter:drop-shadow(0 18px 8px #2c150e77)}
.room-frame :deep(.canvas){background:none;aspect-ratio:1;box-shadow:none;display:block;margin:0;overflow:visible}
.room-frame :deep(.panel){width:100%;aspect-ratio:4/3!important;border:5px solid #543323;box-shadow:0 9px 9px #2c150e50}
.room-furniture{position:absolute;left:17%;right:17%;bottom:17%;height:34%;filter:drop-shadow(4px 12px 12px #2c180d70)}
.furniture-top,.furniture-base,.furniture-detail{display:block;position:absolute}
.furniture-top{inset:0 9% 40%;background:linear-gradient(130deg,#e6d4bc,#b49a7b);border-radius:22% 22% 12% 12%;box-shadow:inset 0 0 0 2px #cfb69e}
.furniture-base{inset:36% 0 5%;background:linear-gradient(145deg,#d8c0a5,#a88765);border-radius:20px 20px 7px 7px;box-shadow:inset 0 -7px 9px #75563b55}
.furniture-detail{left:13%;right:13%;height:12%;bottom:0;background:#432b20;border-radius:5px}
.room-quarto .furniture-top{inset:5% 10% 27%;background:linear-gradient(145deg,#a9754c,#66402b);border-radius:16px 16px 0 0}
.room-quarto .furniture-base{inset:43% 0 8%;background:linear-gradient(145deg,#efe2cf,#bca188);border-radius:8px}
.room-escritorio .furniture-top{inset:18% 0 auto;height:10%;background:#593a28;border-radius:3px}
.room-escritorio .furniture-base{inset:28% 6% 0;background:linear-gradient(90deg,#563a29 0 8%,transparent 8% 92%,#563a29 92%);border-radius:0;box-shadow:none}
.room-escritorio .furniture-detail{left:41%;right:41%;height:45%;bottom:8%;background:#b58d65;border-radius:15px}
.visual-stamp{position:absolute;bottom:.65rem;right:.7rem;font-size:clamp(.48rem,1vw,.64rem);font-weight:700;letter-spacing:.07em;color:#fff2df;background:#352015dd;padding:.4rem .6rem;border-radius:99px}
@media(prefers-reduced-motion:reduce){.room-frame{transition:none}}
</style>
