'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {setImmediate: settled} = require('node:timers/promises');

const project = {duration:8, parts:[], clip:{start:2,end:4}, undo:[], redo:[], serial:0};
const one = {id:'premiere',name:'Consigne',project};
const two = {...one,id:'autre',name:'Copie'};
const key = 'iclab.atelier.version-ouverte.' + JSON.stringify(['source','source']);
function storage(map) {
  return {getItem:k=>map.get(k) ?? null, setItem:(k,v)=>map.set(k,v), removeItem:k=>map.delete(k)};
}

function workshop({versions=[one], current=project, desktop=true, local=new Map(), listing}={}) {
  const elements = new Map(), queries = [];
  function getElementById(id) {
    if (!elements.has(id)) elements.set(id,{setAttribute(){},removeAttribute(){}});
    return elements.get(id);
  }
  const ctx = vm.createContext({document:{getElementById},window:{fuoricampoDesktop:desktop},
    workshopText:key=>require("../ui/langues.js").translate("fr",key),sessionStorage:storage(new Map()),localStorage:storage(local),
    workshopProgress:{hide(){}}, clearTimeout});
  for (const file of ['workshop-project.js','workshop-export.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../ui',file),'utf8'),ctx);
  }
  const api=ctx.mountWorkshopExport({assetId:'source',playableId:'source',recoveredDraft:true,
    firstList:listing || Promise.resolve({versions}),snapshot:()=>current,request:async suffix=>{
      queries.push(suffix);
      if (suffix.endsWith('/export')) return {job:{status:'idle'}};
      return {version:versions.find(v=>suffix==='/'+v.id)};
    }});
  return {api,queries,local,name:()=>getElementById('variantName').textContent,
    label:()=>getElementById('variantLabel').textContent};
}

test('une ancienne variante correspondant au montage et à son historique retrouve son identité',async()=>{
  const w=workshop({versions:[{...two,project:{...project,serial:1}},one]});
  await settled();
  assert.equal(w.name(),'Consigne');
  assert.equal(w.local.get(key),one.id);
  const next=workshop({versions:[one,two],local:w.local,current:{...project,clip:{start:1,end:4}}});
  await settled();
  assert.equal(next.label(),'Brouillon de');
  assert.equal(next.name(),'Consigne');
  assert.deepEqual(next.queries,['/premiere','/premiere/export']);
});

test('deux variantes identiques ou un brouillon différent gardent leur indépendance',async()=>{
  for(const w of [workshop({versions:[one,two]}),workshop({current:{...project,serial:2}})]) {
    await settled();
    assert.equal(w.local.get(key),'');
    assert.ok(w.queries.every(q=>!q.endsWith('/export')));
  }
});

test('un import JSON ou une ouverture explicite pendant la recherche conserve la main',async()=>{
  for(const importing of [true,false]) {
    let resolve;
    const w=workshop({versions:[one,two],listing:new Promise(r=>{resolve=r})});
    if(importing) w.api.imported(); else w.api.opened(two,two.project);
    resolve({versions:[one]});
    await settled();
    assert.equal(w.local.get(key),importing?'':two.id);
    assert.equal(w.name(),importing?'Brouillon':'Copie');
    if(importing) {
      const next=workshop({local:w.local});
      await settled();
      assert.deepEqual(next.queries,[]);
    }
  }
});

test('l’édition navigateur conserve son fonctionnement par session',async()=>{
  const w=workshop({desktop:false,local:new Map([[key,one.id]])});
  await settled();
  assert.deepEqual(w.queries,[]);
});
