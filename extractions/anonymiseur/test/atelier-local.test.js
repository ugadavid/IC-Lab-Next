"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const {randomUUID} = require("node:crypto");
const {Readable, Writable} = require("node:stream");
const {createWorkshop} = require("../atelier-local");
const {createHandler} = require("../http-local");

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(),"extraction-atelier-"));
  t.after(() => fs.rm(root,{recursive:true,force:true}));
  const file = path.join(root,"source.mp4");
  await fs.writeFile(file,"fixture locale");
  const options = {dataDir:path.join(root,"projets"),chooseVideo:async () => file,chooseDestination:async () => file};
  const atelier = createWorkshop(options);
  const source = await atelier.open();
  const project = {format:"iclab-atelier",version:2,assetId:source.id,playableId:source.id,cursor:1,duration:6,
    zoom:1,leftTime:0,parts:[],selectedId:null,serial:0,step:1,magnet:false,preview:false,looping:false,undo:[],redo:[]};
  return {root,file,source,options,atelier,project};
}

test("reprise des variantes, envoi concurrent idempotent et refus d’écraser la vidéo", async t => {
  const {source,atelier,project,options,file} = await fixture(t);
  const id = randomUUID(), versions = atelier.versions(source.id);
  const draft = {name:"Variante",project};
  const [a,b] = await Promise.all([versions.save(id,draft),versions.save(id,draft)]);
  assert.deepEqual(a,b);
  await assert.rejects(versions.save(id,{...draft,name:"Variante différente"}), {status:409});
  const next = createWorkshop(options);
  assert.equal((await next.open()).id,source.id);
  const [one] = await next.versions(source.id).list();
  assert.equal(one.id,id);
  const version = await versions.read(id);
  const job = next.start(next.sourceFor(source.id),version,randomUUID());
  assert.equal(next.start(next.sourceFor(source.id),version,randomUUID()).id,job.id);
  for (let i=0;i<250 && job.status === "starting";i++) await new Promise(r=>setTimeout(r,10));
  assert.equal(job.status,"failed");
  assert.match(job.error,/existe déjà/);
  assert.equal(await fs.readFile(file,"utf8"),"fixture locale");
  assert.deepEqual(await versions.read(id),version);
  await fs.writeFile(file,"autre source");
  await assert.rejects(next.checkSource(next.sourceFor(source.id)),{status:409});
  assert.notEqual((await next.open()).id,source.id);
  await next.close();
});

test("le lecteur local reçoit les plages d’octets du fichier choisi", async t => {
  const {atelier,source} = await fixture(t);
  const host = "127.0.0.1:8797", handle = createHandler(atelier,"http://" + host);
  async function get(url,headers={}) {
    const req = Object.assign(Readable.from([]),{method:"GET",url,headers:{host,...headers}});
    const chunks=[];
    const res=new Writable({write(block,encoding,done){chunks.push(block);done();}});
    res.writeHead=(status,meta)=>{res.status=status;res.meta=meta;res.headersSent=true;};
    await handle(req,res);
    return {status:res.status,meta:res.meta,text:Buffer.concat(chunks).toString()};
  }
  const url="/api/sources/"+source.id+"/media";
  const range=await get(url,{range:"bytes=1-5"});
  assert.equal(range.status,206);
  assert.equal(range.text,"ixtur");
  assert.equal(range.meta["Content-Range"],"bytes 1-5/14");
  assert.equal((await get(url,{range:"bytes=100-"})).status,416);
  assert.equal((await get(url,{origin:"https://exemple.invalid"})).status,403);
  assert.equal((await get("/")).status,200);
  assert.equal((await get("/",{"sec-fetch-site":"cross-site","sec-fetch-dest":"document"})).status,200);
  assert.match((await get("/workshop-timeline.js")).text,/mountWorkshopTimeline/);
});

test("une variante conserve sa plage, son historique et tous les effets aux temps source", async t => {
  const {atelier,source,project,options} = await fixture(t);
  const {workshopRange,workshopRenderKey,validateWorkshopProject} = require("../ui/workshop-project");
  const versions = atelier.versions(source.id), oldId = randomUUID(), id = randomUUID();
  await versions.save(oldId,{name:"Entière",project});
  const mask = {id:1,type:"image",start:.1,end:1,x:.1,y:.1,w:.2,h:.2};
  const variant = {...project,clip:{start:2,end:4},serial:1,parts:[mask],
    undo:[["[]",null],["[]",null,{start:1,end:5}]]};
  await versions.save(id,{name:"Extrait",project:variant});
  const reopened = createWorkshop(options).versions(source.id);
  assert.deepEqual((await reopened.read(id)).project,JSON.parse(JSON.stringify(variant)));
  assert.deepEqual(workshopRange((await reopened.read(oldId)).project),{start:0,end:6});
  assert.notEqual(workshopRenderKey(variant),workshopRenderKey({...variant,clip:null}));
  for (const [start,end] of [[1,1],[4,2],[-1,2],[0,7],[NaN,2],[0,Infinity]]) {
    assert.throws(()=>validateWorkshopProject({...project,clip:{start,end}},source.id,source.id),/bornes/);
  }
});

test("le reçu reste associé à sa version dans un profil Windows au chemin long", async t => {
  const {root,source,project} = await fixture(t);
  const {versionsOnDisk} = require("../stockage");
  const prefix = "profil-de-recette-".repeat(4);
  const versions = versionsOnDisk(path.join(root,prefix,prefix,"projets"),source.id);
  const id = randomUUID(), receipt = {id:randomUUID(),versionId:id,createdAt:new Date().toISOString()};
  await versions.save(id,{name:"Extrait",project:{...project,clip:{start:1,end:3}}});
  await versions.recordExport(id,receipt);
  assert.deepEqual(await versions.lastExport(id),receipt);
});

test("revue des effets intersectant l’extrait, fusion des contextes et bornes exclusives", () => {
  const {reviewIntervals} = require("../ui/workshop-project");
  const parts = [[8.75,12],[4,4.5],[1,2.2],[2,2.6],[4.6,5],[0,1],[10,12]]
    .map(([start,end],i)=>({type:i%2 ? "audio":"image",start,end}));
  const before = JSON.stringify(parts);
  assert.deepEqual(reviewIntervals(parts,{start:2,end:10}),[{start:2,end:6},{start:7.75,end:10}]);
  assert.deepEqual(reviewIntervals([{start:1,end:2},{start:4,end:5}],{start:2,end:4}),[]);
  assert.deepEqual(reviewIntervals([{start:1,end:2},{start:4,end:5}],{start:0,end:7}),[{start:0,end:6}]);
  assert.equal(JSON.stringify(parts),before);
});

test("le lot réutilise le dossier et reprend uniquement l’échec, y compris après un double clic", async t => {
  const {root,options} = await fixture(t);
  const programs = require("../atelier").programs();
  const file = path.join(root,"vidéo.mp4");
  require("node:child_process").execFileSync(programs.ffmpeg,["-v","error","-f","lavfi","-i","testsrc2=s=96x64:r=10:d=2",
    "-c:v","libx264",file],{windowsHide:true});
  let choices = 0;
  const app = createWorkshop({...options,programs,chooseFolder:async()=>{choices++;return root;}});
  t.after(()=>app.close());
  const description = await app.openFile(file), source = app.sourceFor(description.id), versions = app.versions(source.id);
  const ids = [randomUUID(),randomUUID(),randomUUID()];
  const project = {format:"iclab-atelier",version:2,assetId:source.id,playableId:source.id,cursor:0,duration:2,
    zoom:1,leftTime:0,parts:[],selectedId:null,serial:0,step:1,magnet:false,preview:false,looping:false,undo:[],redo:[]};
  const save = (id,name) => versions.save(id,{name,project});
  await save(ids[0],"CON.txt"); await save(ids[2],"CON.txt");
  const existing = path.join(root,"_CON.txt.mp4");
  await fs.writeFile(existing,"déjà là");
  const request = {requestId:randomUUID(),versionIds:ids};
  const batch = app.batchExports.start(source,request);
  assert.equal(app.batchExports.start(source,request),batch);
  await app.batchExports.close();
  assert.deepEqual(batch.items.map(i=>i.status),["completed","failed","completed"]);
  assert.deepEqual([batch.items[0],batch.items[2]].map(i=>path.basename(i.destination)),["_CON.txt (2).mp4","_CON.txt (3).mp4"]);
  const success = JSON.stringify([batch.items[0],batch.items[2]]);
  await save(ids[1],"A/B: fin.");
  const retry = randomUUID();
  app.batchExports.retry(source,batch.id,retry); app.batchExports.retry(source,batch.id,retry);
  await app.batchExports.close();
  assert.equal(batch.status,"completed"); assert.equal(choices,1);
  assert.equal(path.basename(batch.items[1].destination),"A_B_ fin.mp4");
  assert.equal(JSON.stringify([batch.items[0],batch.items[2]]),success);
  assert.equal(await fs.readFile(existing,"utf8"),"déjà là");
  for (const item of batch.items) assert.equal((await versions.lastExport(item.versionId)).id,item.id);
  const item = batch.items[0];
  assert.equal((await app.current(source.id,item.versionId)).mediaUrl,item.mediaUrl);
  await fs.rename(item.destination,item.destination + ".deplace");
  assert.equal((await app.current(source.id,item.versionId)).status,"unavailable");
});
