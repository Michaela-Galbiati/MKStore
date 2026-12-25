export const catalogGroups = [
  {key:'madeiras', label:'1. Madeira', files:['madclara.jpg','madescura.jpg','madmarron.jpg','madbranca.jpg','madcolorido.jpg','madcoloridahorizontal.jpg','madrustica.jpg','madcinza.jpg','madamrela.jpg','madpedaços.jpg']},
  {key:'estampas', label:'2. Estampa', files:['desenhorosa.jpg','desenhoamarelo.jpg','desenholaranja.jpg','desenhovitral.jpg','desenhoestrela.jpg','desenhojoy.jpg','desenhobranco.jpg','desenhoflor.jpg','linho-areia.svg','sombra-mineral.svg','trama-cacau.svg']},
  {key:'bordacores', label:'3. Cor da borda', files:['rosa.jpg','preto.jpg','branco.jpg','laranja.jpg','amarelo.jpg','roxo.jpg','verde.jpg','azul.jpg','borda-cafe.svg','borda-nogueira.svg','borda-caramelo.svg','borda-areia.svg']}
]
export const statuses = ['Solicitado','Em produção','Cancelado']
export const storageKey = 'mkstore-demo-orders-v1'
export function artwork(group, options, title, base = '/') {
  const item = options.find(x => x.title === title)
  const file = item && catalogGroups.find(x=>x.key===group)?.files[item.id-1]
  return file ? base + encodeURIComponent(file) : ''
}
export function makeOrder(form, catalog) {
  const name = form.name.trim()
  const email = form.email.trim()
  const telefone = form.telefone.trim()
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || telefone.replace(/\D/g,'').length < 10) throw new Error('Confira nome, e-mail e telefone com DDD.')
  const order = {name,email,telefone,status:'Solicitado'}
  for (const {key} of catalogGroups) {
    if (!catalog[key].some(item => item.title === form[key])) throw new Error('Selecione madeira, estampa e borda.')
    order[key] = form[key]
  }
  return order
}
export function createDemoStore(storage) {
  const read = () => JSON.parse(storage.getItem(storageKey) || '[]')
  const write = orders => storage.setItem(storageKey, JSON.stringify(orders))
  return {
    list: read,
    create(order) {
      const orders = read()
      const saved = {...order,id: Math.max(0,...orders.map(item=>item.id))+1}
      write([...orders,saved])
      return saved
    },
    update(id,status) {
      if (!statuses.includes(status)) throw new Error('Status inválido.')
      const orders = read()
      const order = orders.find(item=>item.id===id)
      if (!order) throw new Error('Pedido não encontrado.')
      order.status=status
      write(orders)
      return order
    }
  }
}
