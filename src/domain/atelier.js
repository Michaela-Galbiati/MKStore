import {reactive,computed,ref,watch} from 'vue'
import seed from '../../db/demo.json'
import {loadAtelier,saveAtelier,defaultChoices,addLine,submitCart,changeOrderStatus,total} from './atelier.mjs'
export const catalog=seed.Personalizado
let storage=null
try{storage=window.localStorage}catch{/* storage may be disabled */}
export const atelier=reactive(loadAtelier(storage,catalog))
export const storageAvailable=ref(!!storage)
watch(atelier,()=>{storageAvailable.value=saveAtelier(storage,atelier)},{deep:true,flush:'sync'})
export const cartQuantity=computed(()=>atelier.cart.reduce((s,l)=>s+l.quantity,0))
export const cartTotal=computed(()=>total(atelier.cart))
export function sampleFor(slug){
  const sample=defaultChoices(catalog)
  const option=(key,index)=>catalog[key][index].title
  if(slug==='essencial')return {...sample,estampas:option('estampas',8),bordacores:option('bordacores',11)}
  if(slug==='classico')return {...sample,madeiras:option('madeiras',2),estampas:option('estampas',9),bordacores:option('bordacores',10)}
  if(slug==='colecao')return {...sample,madeiras:option('madeiras',1),estampas:option('estampas',10),bordacores:option('bordacores',8)}
  return sample
}
export function draftFor(slug){if(!atelier.drafts[slug])atelier.drafts[slug]=sampleFor(slug);return atelier.drafts[slug]}
export const resetDraft=slug=>{atelier.drafts[slug]=sampleFor(slug)}
export const addConfiguration=(slug,choices,quantity)=>addLine(atelier,{model:slug,choices,quantity},catalog)
export const placeDemoOrder=()=>submitCart(atelier,catalog)
export const setStatus=(id,status)=>changeOrderStatus(atelier,id,status)
