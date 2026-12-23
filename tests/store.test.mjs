import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {artwork,makeOrder,createDemoStore} from '../src/domain/store.mjs'
const catalog=JSON.parse(readFileSync(new URL('../db/demo.json',import.meta.url))).Personalizado
const form={name:' Teste ',email:'cliente@example.com',telefone:'(11) 99999-0000',...Object.fromEntries(Object.entries(catalog).map(([key,options])=>[key,options[0].title]))}
test('all options resolve to existing artwork',()=>{for(const [key,options] of Object.entries(catalog))for(const option of options) assert.ok(existsSync(new URL('../public'+decodeURIComponent(artwork(key,options,option.title)),import.meta.url)))})
test('payload reflects selected composition and validates contact',()=>{assert.equal(makeOrder(form,catalog).name,'Teste');assert.throws(()=>makeOrder({...form,email:'invalid'},catalog));assert.throws(()=>makeOrder({...form,madeiras:'unknown'},catalog))})
test('demo creates, persists and updates orders without deleting',()=>{const data=new Map();const storage={getItem:key=>data.get(key),setItem:(key,val)=>data.set(key,val)};const store=createDemoStore(storage);assert.deepEqual(store.list(),[]);const order=store.create(makeOrder(form,catalog));assert.equal(order.id,1);assert.equal(store.create(makeOrder(form,catalog)).id,2);assert.equal(createDemoStore(storage).list().length,2);assert.equal(store.update(1,'Cancelado').status,'Cancelado');assert.equal(store.list().length,2);assert.throws(()=>store.update(1,'unknown'))})
