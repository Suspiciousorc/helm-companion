// Creature profiles are optional reference-only companions to the legacy package.
let bestiaryType='all',bestiaryCR='all',bestiarySort='name';
const crNumber=cr=>String(cr).includes('/')?String(cr).split('/').map(Number).reduce((a,b)=>a/b):Number(cr);
const creatureFamily=p=>p.creatureType.split(' (')[0];
const signed=n=>(n>=0?'+':'')+n;
function resetBestiaryFilters(){bestiaryType='all';bestiaryCR='all';bestiarySort='name'}
function bestiarySelect(label,key,options,value,onchange,parent){
 const wrap=el('label',label,parent);const select=el('select','',wrap);select.setAttribute('aria-label',label);select.id=key;for(const [v,t] of options){const o=el('option',t,select);o.value=v}select.value=value;select.onchange=()=>{onchange(select.value);page=0;reset();renderCatalog()};
}
function bestiaryControls(base,enabled){
 const bar=$('bestiaryFilters');bar.replaceChildren();bar.hidden=!enabled;if(!enabled)return;
 const ps=base.map(r=>BESTIARY[r.id]).filter(Boolean);
 const types=[...new Set(ps.map(creatureFamily))].sort();const crs=[...new Set(ps.map(p=>p.challengeRating))].sort((a,b)=>crNumber(a)-crNumber(b));
 if(!types.includes(bestiaryType))bestiaryType='all';if(!crs.includes(bestiaryCR))bestiaryCR='all';
 bestiarySelect('Creature type','creatureType',[['all','All creature types'],...types.map(x=>[x,x])],bestiaryType,v=>bestiaryType=v,bar);
 bestiarySelect('Challenge rating','creatureCR',[['all','All CRs'],...crs.map(x=>[x,'CR '+x])],bestiaryCR,v=>bestiaryCR=v,bar);
 bestiarySelect('Sort by','creatureSort',[['name','Name A–Z'],['cr','Challenge: low to high'],['crdesc','Challenge: high to low'],['hp','Hit points: high to low']],bestiarySort,v=>bestiarySort=v,bar);
 const clear=action('Reset filters',bar,()=>{resetBestiaryFilters();page=0;reset();renderCatalog()});clear.className='bestiary-reset';
}
function bestiaryMatches(r){const p=BESTIARY[r.id];return !!p&&(bestiaryType==='all'||creatureFamily(p)===bestiaryType)&&(bestiaryCR==='all'||p.challengeRating===bestiaryCR)}
function bestiaryCompare(a,b){const x=BESTIARY[a.id],y=BESTIARY[b.id];const fallback=a.title.localeCompare(b.title)||String(a.system?.edition).localeCompare(String(b.system?.edition));if(!x||!y)return fallback;switch(bestiarySort){case'cr':return crNumber(x.challengeRating)-crNumber(y.challengeRating)||fallback;case'crdesc':return crNumber(y.challengeRating)-crNumber(x.challengeRating)||fallback;case'hp':return y.hitPoints.average-x.hitPoints.average||fallback;default:return fallback}}
function addFact(parent,label,value){const cell=el('div','',parent);el('small',label,cell);el('strong',String(value),cell)}
function renderCreatureSheet(r,d){
 const p=BESTIARY[r.id];if(!p)return false;
 const subtitle=el('p',p.size+' '+p.creatureType+' · '+p.alignment,d);subtitle.className='creature-subtitle';
 const stats=el('div','',d);stats.className='stats creature-vitals';addFact(stats,'Armor class',p.armorClass);addFact(stats,'Hit points',p.hitPoints.average+' ('+p.hitPoints.dice+')');addFact(stats,'Challenge rating',p.challengeRating+' · '+p.xp+' XP');if(p.initiative)addFact(stats,'Initiative',signed(p.initiative.modifier)+' ('+p.initiative.score+')');else addFact(stats,'Initiative (DEX)',signed(Math.floor((p.abilities.DEX-10)/2)));addFact(stats,'Proficiency',signed(p.proficiencyBonus));addFact(stats,'Passive perception',p.passivePerception);
 const moves=el('p','Movement: '+Object.entries(p.movementFt).map(([k,v])=>k+' '+v+' ft').join(' · '),d);moves.className='creature-facts';
 const ability=el('div','',d);ability.className='ability-grid';for(const [key,score] of Object.entries(p.abilities)){const cell=el('div','',ability);el('small',key,cell);el('strong',String(score),cell);const mod=Math.floor((score-10)/2);el('span',signed(mod),cell);if(Object.hasOwn(p.savingThrows,key)&&p.savingThrows[key]!==mod)el('small','SAVE '+signed(p.savingThrows[key]),cell)}
 const fact=(label,v)=>{if(!v)return;const line=el('p','',d);line.className='creature-facts';el('strong',label+' ',line);el('span',v,line)};
 fact('Skills',Object.entries(p.skills).map(([k,v])=>k+' '+signed(v)).join(' · '));
 fact('Special senses',Object.entries(p.senses).map(([k,v])=>k+' '+v+' ft').join(' · '));
 fact('Languages',p.languages.length?p.languages.join(' · '):'None');
 fact('Damage resistances',p.damageResistances.join(' · '));fact('Damage vulnerabilities',p.damageVulnerabilities.join(' · '));fact('Damage immunities',p.damageImmunities.join(' · '));fact('Condition immunities',p.conditionImmunities.join(' · '));fact('Listed gear',p.gear.join(' · '));
 if(p.traits.length){el('h3','Traits',d);for(const t of p.traits){const card=el('div','',d);card.className='creature-card';el('strong',t.name,card);el('p',t.notes,card)}}
 el('h3','Actions',d);for(const a of p.actions){const card=el('div','',d);card.className='creature-card';const head=el('div','',card);head.className='action-head';el('strong',a.name,head);if(a.activation==='bonus')el('small','BONUS ACTION',head);else if(a.recharge)el('small','RECHARGE '+a.recharge.join('–'),head);const tags=[];if(a.attackBonus!==undefined)tags.push(signed(a.attackBonus)+' to hit');if(a.reachFt)tags.push(a.reachFt+' ft reach');if(a.rangeFt)tags.push('Range '+a.rangeFt.normal+(a.rangeFt.long!==a.rangeFt.normal?'/'+a.rangeFt.long:'')+' ft');if(a.save)tags.push(a.save.ability+' DC '+a.save.dc);if(tags.length){const line=el('div',tags.join(' · '),card);line.className='action-meta'}for(const m of a.damage||[]){const line=el('div',m.average+' ('+m.formula+') '+m.type+(m.notes?' — '+m.notes:''),card);line.className='damage-line'}if(a.notes)el('p',a.notes,card)}
 const note=el('p','Adapted '+p.source.document+' creature reference. Conditional effects require GM review. ',d);note.className='rule-note';const source=el('a','Check source',note);source.href=p.source.url;source.target='_blank';source.rel='noopener noreferrer';
 return true;
}
