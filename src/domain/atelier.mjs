import {catalogGroups,statuses} from './store.mjs'

export const models = [
  {slug:'essencial',name:'Essencial',size:'30 × 40 cm',price:89,description:'Formato compacto para destacar uma pequena composição.'},
  {slug:'classico',name:'Clássico',size:'45 × 60 cm',price:139,description:'Proporção versátil com espaço para explorar textura e estampa.'},
  {slug:'colecao',name:'Coleção',size:'60 × 80 cm',price:199,description:'Uma área visual maior para composições marcantes.'}
]
export const atelierKey='mkstore-atelier-local-v2'
export const modelBySlug=slug=>models.find(m=>m.slug===slug)
export const defaultChoices=catalog=>Object.fromEntries(catalogGroups.map(({key})=>[key,catalog[key][0].title]))
export const isComposition=(choices,catalog)=>!!choices&&catalogGroups.every(({key})=>catalog[key].some(x=>x.title===choices[key]))
export const money=value=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(value)
export const lineTotal=line=>modelBySlug(line.model).price*line.quantity
export const total=lines=>lines.reduce((sum,line)=>sum+lineTotal(line),0)
export function makeLine(model,choices,quantity,catalog){
  if(!modelBySlug(model)||!isComposition(choices,catalog))throw new Error('Escolha um modelo e todas as opções.')
  if(!Number.isInteger(quantity)||quantity<1||quantity>12)throw new Error('Escolha de 1 a 12 peças.')
  return {model,choices:Object.fromEntries(catalogGroups.map(({key})=>[key,choices[key]])),quantity}
}
export function freshState(){return {drafts:{},cart:[],orders:[],nextLine:1,nextOrder:1}}
export function normalizeState(raw,catalog){
  const state=freshState()
  if(!raw||typeof raw!=='object')return state
  for(const m of models){if(isComposition(raw.drafts?.[m.slug],catalog))state.drafts[m.slug]=makeLine(m.slug,raw.drafts[m.slug],1,catalog).choices}
  const ids=new Set()
  for(const line of Array.isArray(raw.cart)?raw.cart:[]){
    try{if(!Number.isInteger(line.id)||line.id<1||ids.has(line.id))continue
      state.cart.push({...makeLine(line.model,line.choices,line.quantity,catalog),id:line.id});ids.add(line.id)}catch{/* ignore malformed record */}
  }
  const orderIds=new Set()
  for(const order of Array.isArray(raw.orders)?raw.orders:[]){
    if(!Number.isInteger(order?.id)||order.id<1||orderIds.has(order.id)||!statuses.includes(order.status)||!Array.isArray(order.lines)||!order.lines.length)continue
    try{
      const lines=order.lines.map(line=>makeLine(line.model,line.choices,line.quantity,catalog))
      const history=(Array.isArray(order.history)?order.history:[]).filter(h=>statuses.includes(h))
      state.orders.push({id:order.id,lines,status:order.status,history:history.length&&history.at(-1)===order.status?history:[order.status]});orderIds.add(order.id)
    }catch{/* ignore malformed record */}
  }
  state.nextLine=Math.max(0,...ids)+1;state.nextOrder=Math.max(0,...orderIds)+1
  return state
}
export function loadAtelier(storage,catalog){
  try{return normalizeState(JSON.parse(storage.getItem(atelierKey)||'null'),catalog)}catch{return freshState()}
}
export function saveAtelier(storage,state){
  try{storage.setItem(atelierKey,JSON.stringify(state));return true}catch{return false}
}
export function addLine(state,line,catalog){
  const valid=makeLine(line.model,line.choices,line.quantity,catalog)
  const existing=state.cart.find(l=>l.model===valid.model&&catalogGroups.every(({key})=>l.choices[key]===valid.choices[key]))
  if(existing){if(existing.quantity+valid.quantity>12)throw new Error('Limite de 12 peças por composição.');existing.quantity+=valid.quantity;return existing}
  const saved={...valid,id:state.nextLine++};state.cart.push(saved);return saved
}
export function submitCart(state,catalog){
  if(!state.cart.length)throw new Error('Adicione uma composição ao carrinho.')
  const order={id:state.nextOrder++,lines:state.cart.map(l=>makeLine(l.model,l.choices,l.quantity,catalog)),status:'Solicitado',history:['Solicitado']}
  state.orders.push(order);state.cart=[];return order
}
export function changeOrderStatus(state,id,status){
  if(!statuses.includes(status))throw new Error('Status inválido.')
  const order=state.orders.find(o=>o.id===id);if(!order)throw new Error('Pedido não encontrado.')
  if(order.status!==status){order.status=status;order.history.push(status)}
  return order
}
