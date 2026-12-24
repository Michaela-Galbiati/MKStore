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
export const draftFor=slug=>atelier.drafts[slug]||(atelier.drafts[slug]=defaultChoices(catalog))
export const resetDraft=slug=>{atelier.drafts[slug]=defaultChoices(catalog)}
export const addConfiguration=(slug,choices,quantity)=>addLine(atelier,{model:slug,choices,quantity},catalog)
export const placeDemoOrder=()=>submitCart(atelier,catalog)
export const setStatus=(id,status)=>changeOrderStatus(atelier,id,status)
