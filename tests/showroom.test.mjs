import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {moods,rooms,presetFor,validMood} from '../src/domain/showroom.mjs'
import {models,makeLine,normalizeState,defaultChoices} from '../src/domain/atelier.mjs'
import {catalogGroups,artwork} from '../src/domain/store.mjs'
const catalog=JSON.parse(readFileSync(new URL('../db/demo.json',import.meta.url))).Personalizado
test('33 material samples and all public media references exist locally',()=>{
 assert.equal(Object.values(catalog).flat().length,33)
 for(const g of catalogGroups){
  assert.equal(g.files.length,catalog[g.key].length)
  for(const item of catalog[g.key]){
   const file=decodeURIComponent(artwork(g.key,catalog[g.key],item.title,''))
   assert.ok(existsSync(new URL('../public/'+file,import.meta.url)),file)
  }
 }
})
test('four curated styles, three models and three rooms are supported',()=>{
 assert.equal(moods.length,4);assert.equal(rooms.length,3)
 for(const mood of moods){
  assert.ok(validMood(mood,catalog));assert.ok(existsSync(new URL('../public/'+mood.image,import.meta.url)))
  for(const model of models){
   const selection=presetFor(mood.id,model.slug,catalog)
   assert.deepEqual(makeLine(model.slug,selection,1,catalog).choices,mood.choices)
   assert.notEqual(selection,mood.choices)
  }
 }
 assert.throws(()=>presetFor('inexistente','colecao',catalog))
 assert.throws(()=>presetFor('cafe','inexistente',catalog))
})
test('existing old-style compositions remain valid after adding premium samples',()=>{
 const choices=defaultChoices(catalog)
 const state=normalizeState({cart:[{id:1,model:'essencial',choices,quantity:2}]},catalog)
 assert.equal(state.cart.length,1);assert.deepEqual(state.cart[0].choices,choices)
})
