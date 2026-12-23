import { createDemoStore } from './store.mjs'
import seed from '../../db/demo.json'

const api = process.env.VUE_APP_API_URL
async function request(path, options = {}) {
  const response = await fetch(api.replace(/\/$/,'') + path, { ...options, headers: {'Content-Type':'application/json'} })
  if (!response.ok) throw new Error('A API não conseguiu concluir a operação.')
  return response.json()
}
const demo = () => createDemoStore(window.localStorage)
export const repository = {
  async catalog() { return api ? request('/Personalizado') : seed.Personalizado },
  async list() { return api ? request('/Pedido') : demo().list() },
  async create(order) { return api ? request('/Pedido',{method:'POST',body:JSON.stringify(order)}) : demo().create(order) },
  async update(id,status) { return api ? request('/Pedido/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({status})}) : demo().update(id,status) }
}
