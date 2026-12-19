'use strict';
const budget=require('./budget');
const catalog=require('./helm-catalog.json');
const creatures=require('./helm-bestiary.json').profiles;
const items=new Map(catalog.resources.filter(r=>r.type==='item').map(r=>[r.id,r]));
const assert=(v,m)=>{if(!v)throw Error(m)};
const whole=(v,max=999)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
function stage(p,edition){
 assert(p&&['2014','2024'].includes(edition)&&p.edition===edition,'Edition mismatch');
 assert(p.execution==='none'&&p.requiresGMReview===true,'Unsafe execution policy');
 assert(typeof p.name==='string'&&p.name.trim()&&p.name.length<=200,'Invalid name');
 assert(Array.isArray(p.rows)&&p.rows.length<=500,'Invalid rows');
 const encounter=p.format==='helm.encounter.candidate.1';
 assert(encounter||p.format==='helm.loot.candidate.1','Unsupported format');
 const rows=p.rows.map(r=>{assert(r&&whole(r.quantity)&&r.quantity>0,'Invalid quantity');
 if(encounter){const c=Object.hasOwn(creatures,r.id)?creatures[r.id]:null;assert(c&&c.edition===edition,'Unknown creature or edition');assert(r.xp===c.xp&&r.cr===c.challengeRating&&r.name===c.name,'Creature metadata mismatch');return {id:c.resourceId,name:c.name,xp:c.xp,cr:c.challengeRating,quantity:r.quantity,version:c.resourceVersion};}
 if(r.kind==='valuables'){assert(['Gem','Art object'].includes(r.name)&&[10,50,100,500,1000,5000].includes(r.valueGp)&&!r.id,'Invalid valuable');return {kind:'valuables',name:r.name,valueGp:r.valueGp,quantity:r.quantity};}
 const i=items.get(r.id);assert(i&&i.edition===edition&&r.name===i.title,'Unknown item or edition');return {id:i.id,name:i.title,quantity:r.quantity,version:i.version};});
 let result;
 if(encounter){const levels=p.result?.partyLevels;assert(Array.isArray(levels)&&levels.length<=100,'Invalid party');result={...budget(edition,levels,rows),partyLevels:[...levels]};}
 else{const c=p.result?.currency;assert(c&&Object.keys(c).length===5,'Invalid currency');const currency={};for(const k of ['cp','sp','ep','gp','pp']){assert(whole(c[k],1000000000),'Invalid coin count');currency[k]=c[k];}result={currency,knownValueGp:(currency.cp+currency.sp*10+currency.ep*50+currency.gp*100+currency.pp*1000+rows.reduce((s,r)=>s+(r.valueGp||0)*r.quantity*100,0))/100};}
 const equal=(a,b)=>Array.isArray(a)?Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>equal(v,b[i])):a&&typeof a==='object'?b&&typeof b==='object'&&Object.keys(a).every(k=>equal(a[k],b[k])):typeof a==='number'?typeof b==='number'&&Math.abs(a-b)<1e-7:a===b;
 assert(equal(result,p.result),'Export totals mismatch');
 return {format:'helm.connect.review.1',status:'pending-gm-review',execution:'none',destination:encounter?'encounter-preparation':'loot-pack-preparation',edition,name:p.name,rows,result,catalogRelease:catalog.release};
}
module.exports={stage};
if(require.main===module){try{const fs=require('fs');const path=process.argv[2];assert(fs.statSync(path).size<=2000000,'File too large');console.log(JSON.stringify(stage(JSON.parse(fs.readFileSync(path,'utf8')),process.argv[3]),null,2));}catch(e){console.error(e.message);process.exitCode=1;}}
