'use strict';
// V4.2: data figures transcribed from individual question statements; no answers in pre-validation graphics.
const V42DATA={
 q006:[['Capteurs','2 500'],['Messages / s / capteur','8'],['Octets / message','400']],
 q007:[['Débit','25 Mo/s'],['Rétention','10 jours'],['Réplication','Aucune']],
 q008:[['Volume brut','12 To'],['Exemplaires','3'],['Marge','20 %']],
 q029:[['Taille du fichier','350 MiB'],['Taille d’un bloc','128 MiB']],
 q030:[['Taille du fichier','350 MiB'],['Taille d’un bloc','128 MiB']],
 q031:[['Fichier A','129 MiB'],['Fichier B','255 MiB'],['Bloc','128 MiB'],['Facteur','3']],
 q032:[['Fichier','350 MiB'],['Facteur','3']],
 q078:[['Fichier A','280 MiB'],['Fichier B','140 MiB'],['Split','128 MiB']],
 q079:[['Tâches Map','11'],['Simultanées (maximum)','4']],
 q087:[['Fragment 1','mer ciel mer'],['Fragment 2','ciel mer']],
 q088:[['Paire 1','(Nabeul, 30)'],['Paire 2','(Tunis, 8)'],['Paire 3','(Nabeul, 12)']],
 q150:[['État initial','stock: 11'],['Opération','$inc: {stock: 4}']],
 q155:[['Documents / page','5'],['Page demandée','4'],['Première page','1']],
 q156:[['Coûts (ordre initial)','12 · 45 · 18 · 70'],['Tri','cost: 1'],['Limite','2']],
 q199:[['Capteurs','600'],['Messages / s / capteur','5'],['Octets / message','200']],
 q202:[['Fichier','600 MiB'],['Bloc','256 MiB'],['Facteur','3']],
 q208:[['Vente 1','Sfax · 45'],['Vente 2','Tunis · 25'],['Vente 3','Sfax · 15']],
 q211:[['Capteurs','2 400'],['Messages / s / capteur','5'],['Octets / message','250']],
 q223:[['Images / jour','8 000'],['Taille / image','25 Mo'],['Rétention','10 jours']],
 q227:[['Débit','Satisfaisant'],['p95 mesuré','9 s'],['Objectif p95','5 s']],
 q246:[['Fichier','900 MiB'],['Split','256 MiB']],
 q248:[['Stockage · besoin / mesure','90 / 100 To'],['Débit · besoin / mesure','50 / 45 Mo/s'],['Latence','Non testée']],
 q255:[['Fichier A','300 MiB'],['Fichier B','500 MiB'],['Split','128 MiB']],
 q256:[['Maps créées','7'],['Maps simultanées (max.)','3']]
};
// Neutral physical illustrations, explicitly assigned to suitable questions. Not used during mock exams.
const V42CONTEXT={q001:'134',q006:'134',q199:'127',q200:'127',q211:'127',q212:'127',q213:'127',q029:'135',q030:'135',q031:'135',q032:'135',q202:'135',q214:'135',q216:'135',q203:'144',q235:'144',q239:'144',q240:'144',q078:'142',q079:'142',q246:'142',q255:'142',q256:'142',q247:'133',q248:'133',q249:'142',q252:'133',q253:'142',q254:'142',q257:'142'};
// Exact topology from statements, without highlighting surviving copies or a computed answer.
const V42TOPO={q203:[['N1','B1','En panne'],['N2','B1 · B2','Actif'],['N3','B2','En panne']],q235:[['N1','B1','Actif'],['N2','B1 · B2','Indisponible'],['N3','B1 · B2','Actif'],['N4','B2','Indisponible']]};
const V42BLOCKS={q029:[350,128],q030:[350,128],q031:[129,128,255],q078:[280,128,140],q202:[600,256],q214:[780,256],q246:[900,256],q255:[300,128,500]};
const V42ASSETS=Object.values(VISUAL41.themes).concat(Object.values(VISUAL41.cases),VISUAL41.labs,Object.values(VISUAL41.course));
function v42Asset(n){return V42ASSETS.find(x=>x.src.endsWith('visuel-'+n+'.webp'))}
function v42Figure(asset,title,kind='correction'){
 if(!asset)return '';
 const desc=kind==='context'?'Contexte illustratif — rendu 3D issu du cours, sans résultat chiffré.':'Illustration de référence du thème — distincte des données de la question.';
 return `<figure class="v42-figure ${kind==='context'?'v42-context':'v42-explainer'}"><button type="button" class="v42-image-button" data-v42-image="${esc(asset.src)}" data-v42-title="${esc(title)}" data-v42-caption="${esc(desc+' '+asset.source+' · page PDF '+asset.page)}" aria-label="Agrandir : ${esc(title)}">${visual41(asset,title)}<span class="v42-zoom" aria-hidden="true">⤢</span></button><figcaption><span>${esc(desc)}</span><small>${esc(asset.source)} · p. PDF ${asset.page}</small></figcaption></figure>`;
}
function v42Data(q){let data=V42DATA[q.id],top=V42TOPO[q.id];return (data?`<section class="v42-data" aria-label="Données de l’énoncé"><div class="v42-kicker">DONNÉES FOURNIES</div><dl>${data.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>`:'')+(top?`<section class="v42-data"><div class="v42-kicker">ÉTAT DU CLUSTER · DONNÉES FOURNIES</div><div class="v42-topology">${top.map(([n,b,status])=>`<div class="v42-node"><div class="v42-server-img" aria-hidden="true"></div><strong>${n}</strong><span>${b}</span><small>${status}</small></div>`).join('')}</div><p class="caption">Placement et état repris de l’énoncé, avant restauration éventuelle des réplicas.</p></section>`:'')}
function v42Worked(q){let data=V42BLOCKS[q.id];if(!data)return '';let [size,unit,second]=data;let split=q.theme==='splits';let row=(n,label)=>{let count=Math.ceil(n/unit);return `<div class="v42-blockrow"><strong>${label} · ${n} MiB</strong><div class="v42-blocks">${Array.from({length:count},(_,i)=>{let nbytes=Math.min(unit,n-i*unit);return `<div class="v42-block"><div class="v42-fill" style="--fill:${nbytes/unit*100}%"></div><span>${split?'S':'B'}${i+1}</span><b>${nbytes} MiB</b></div>`}).join('')}</div><small>${count} ${split?'splits':'blocs logiques'}</small></div>`};return `<section class="v42-worked"><div class="v42-kicker">VISUALISATION DU RAISONNEMENT</div><h3>${split?'Découpage logique par fichier':'Découpage du fichier en blocs'}</h3>${row(size,second?'Fichier A':'Fichier')}${second?row(second,'Fichier B'):''}<p class="caption">${split?'Hypothèse : fichiers splittables et une tâche Map par split.':'Représentation des données utiles, avant réplication.'}</p></section>`}
// Align lab context with the actual technical topic. Illustrations that reveal roles/answers stay in corrections only.
const v42LabIds=['134','142','135','144','144','135','135','142','142','146','142','142','142','136','136','136'];
v42LabIds.forEach((n,i)=>{let a=v42Asset(n);if(a)VISUAL41.labs[i]=a});
// Avoid illustrating a medical imaging archive with a patient monitor; use neutral storage infrastructure instead.
VISUAL41.cases[5]=v42Asset('135');
// Short sessions, selected without changing the question bank or evaluation rules.
let v42Length='10';let v42Previous=null;
function v42RememberSeries(){if(state.practice&&state.practice.ids.length>1)v42Previous=JSON.parse(JSON.stringify(state.practice))}
const v42PracticeBase=practice;practice=function(){v42PracticeBase();if(!state.practice){let pool=$('#pool-count');if(pool){pool.insertAdjacentHTML('afterend',`<div class="v42-session"><div><strong>Choisir la durée de la série</strong><small>Les questions non évaluées sont prioritaires avec « Commencer ». La banque complète reste accessible.</small></div><label class="field">Nombre de questions<select id="v42-length">${[['10','10 questions'],['20','20 questions'],['0','Toutes les questions']].map(([v,l])=>opt(v,l,v42Length)).join('')}</select></label></div>`);$('#v42-length').addEventListener('change',e=>v42Length=e.target.value);}}};
const v42RenderBase=renderQuestion;renderQuestion=function(){v42RenderBase();if(!active)return;let {q,mode,session}=active,locked=mode==='practice'&&!!session.results[q.id],slot=$('#question-slot'),article=slot?.querySelector('.question');if(!article)return;
 let qmeta=article.querySelector('.qmeta'),prompt=article.querySelector('.qprompt');qmeta?.insertAdjacentHTML('beforeend',`<span class="v42-ref">${esc(q.id.toUpperCase())}</span>`);
 // Keep data visible in both modes, since it only reformats the prompt.
 let data=v42Data(q);if(data){let anchor=article.querySelector('pre.code')||prompt;anchor.insertAdjacentHTML('afterend',data)}
 if(mode==='practice'&&!locked&&V42CONTEXT[q.id]){let asset=v42Asset(V42CONTEXT[q.id]);let anchor=article.querySelector('.v42-data')||article.querySelector('pre.code')||prompt;anchor.insertAdjacentHTML('afterend',`<details class="v42-context-box"><summary>Voir l’illustration du contexte ${visual41(asset,"", "v42-thumb")}</summary>${v42Figure(asset,'Équipement de référence','context')}</details>`)}
 // Letter markers and explicit correctness independent of color.
 article.querySelectorAll('label.option:has(input[name=answer])').forEach((el,i)=>{let marker=document.createElement('span');marker.className='v42-option-letter';marker.textContent=String.fromCharCode(65+i);marker.setAttribute('aria-hidden','true');el.insertBefore(marker,el.querySelector('span'));if(locked&&(el.classList.contains('good')||el.classList.contains('bad'))){let status=document.createElement('small');status.className='v42-option-status';status.textContent=el.classList.contains('good')?'Attendue':'Sélection incorrecte';el.append(status)}});
 if(locked){let feedback=article.querySelector('.feedback');if(feedback){let result=session.results[q.id];if(q.type!=='open'){feedback.insertAdjacentHTML('afterbegin',`<div class="v42-kicker">BILAN · ${Math.round(result.score*100)} %</div>`)}let work=v42Worked(q);feedback.insertAdjacentHTML('afterend',work+`<details class="v42-correction-art"><summary>Explorer l’illustration de la notion</summary>${v42Figure(VISUAL41.themes[q.theme],themeBy[q.theme].title)}</details>`);}}
 if(mode==='practice'&&v42Previous){article.querySelector('.nav-q')?.insertAdjacentHTML('beforebegin','<div class="v42-return"><button class="secondary" id="v42-return-series">← Revenir à ma série précédente</button></div>')}
 let input=article.querySelector('#answer-text');if(input&&q.type==='number')input.setAttribute('aria-describedby','v42-unit-help');if(input&&q.type==='number')input.insertAdjacentHTML('afterend','<small id="v42-unit-help">Valeur numérique seule ; virgule ou point décimal accepté.</small>');
};
const v42MockBase=mockResults;mockResults=function(){v42MockBase();let s=state.mock;if(!s?.finished)return;main.querySelectorAll('details.lesson').forEach((d,i)=>{let q=byId[s.ids[i]];if(q)d.insertAdjacentHTML('beforeend',v42Worked(q)+v42Figure(VISUAL41.themes[q.theme],themeBy[q.theme].title))})};
// Native accessible dialog with keyboard escape, focus restoration and responsive full-size view.
const v42Dialog=document.createElement('dialog');v42Dialog.id='v42-lightbox';v42Dialog.setAttribute('aria-labelledby','v42-dialog-title');v42Dialog.innerHTML='<div class="v42-dialog-head"><h2 id="v42-dialog-title">Illustration</h2><button type="button" id="v42-close" class="secondary">Fermer ×</button></div><img alt=""><p></p>';document.body.append(v42Dialog);let v42Opener=null;
document.addEventListener('click',ev=>{let b=ev.target.closest('button');if(!b)return;if(b.dataset.v42Image){v42Opener=b;v42Dialog.querySelector('h2').textContent=b.dataset.v42Title;let im=v42Dialog.querySelector('img');im.src=b.dataset.v42Image;im.alt=b.dataset.v42Title;v42Dialog.querySelector('p').textContent=b.dataset.v42Caption;v42Dialog.showModal();$('#v42-close').focus()}else if(b.id==='v42-close'){v42Dialog.close()}else if(b.id==='v42-return-series'&&v42Previous){state.practice=v42Previous;v42Previous=null;save();go('practice')}});v42Dialog.addEventListener('close',()=>{if(v42Opener?.isConnected)v42Opener.focus()});v42Dialog.addEventListener('click',e=>{if(e.target===v42Dialog)v42Dialog.close()});
// Homepage render after contextual asset corrections.
go('home');
