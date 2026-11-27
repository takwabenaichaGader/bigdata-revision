(function(root){'use strict';
const DAY=86400000, intervals=[1,3,7,14,30];
const confidenceLevels=['low','medium','high'];
const finiteScore=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0&&x<=1;
function initial(record,now=Date.now()){
 if(!record||record.kind!=='objective'||!finiteScore(record.score))return null;
 const t=Date.parse(record.at);return {stage:0,due:record.score<1?now:(Number.isFinite(t)?t:now)+DAY,last: Number.isFinite(t)?t:now,confidence:null};
}
function schedule(previous,score,confidence,now=Date.now()){
 const c=confidenceLevels.includes(confidence)?confidence:null;
 let stage=0;
 // Repetition before due never advances the interval or postpones the due date.
 if(score<1)return {stage:0,due:now+DAY,last:now,confidence:c};
 if(c==='low')return {stage:0,due:Math.min(previous?.due??Infinity,now+DAY),last:now,confidence:c};
 if(previous){stage=Math.max(0,Math.min(intervals.length-1,previous.stage));if(now<previous.due)return {...previous,confidence:c};if(now-previous.last<DAY)return {stage,due:now+DAY,last:now,confidence:c};stage=Math.min(intervals.length-1,stage+1)}
 return {stage,due:now+intervals[stage]*DAY,last:now,confidence:c};
}
function entries(questions,records,plan={},now=Date.now()){
 return questions.filter(q=>q.type!=='open'&&records[q.id]?.kind==='objective').map(q=>({q,r:records[q.id],s:plan[q.id]||initial(records[q.id],now)})).filter(x=>x.s).sort((a,b)=>a.s.due-b.s.due);
}
function validateBackup(data,questions){
 if(!data||typeof data!=='object'||Array.isArray(data)||!data.records||typeof data.records!=='object'||Array.isArray(data.records)||!Array.isArray(data.favorites)||!Array.isArray(data.history))throw Error('Format de sauvegarde non reconnu.');
 const ids=new Map(questions.map(q=>[q.id,q]));let records={},plan={},favorites=[],history=[];
 for(const [id,v] of Object.entries(data.records)){
  const q=ids.get(id);if(!q||!v||!finiteScore(v.score)||v.kind!==(q.type==='open'?'autoévaluation':'objective')||!Number.isInteger(v.attempts)||v.attempts<1||!Number.isFinite(Date.parse(v.at)))throw Error('Enregistrement invalide : '+id);
  records[id]={score:v.score,kind:v.kind,attempts:v.attempts,firstScore:finiteScore(v.firstScore)?v.firstScore:undefined,streak:Number.isInteger(v.streak)&&v.streak>=0?Math.min(v.streak,v.attempts):0,at:v.at};
 }
 for(const id of data.favorites){if(!ids.has(id))throw Error('Favori inconnu.');if(!favorites.includes(id))favorites.push(id)}
 for(const h of data.history){if(!h||!Number.isFinite(Date.parse(h.date))||typeof h.score!=='number'||h.score<0||h.score>20||!Number.isFinite(h.score)||![30,45,60,90].includes(h.duration))throw Error('Historique de simulation invalide.');history.push({date:h.date,score:h.score,duration:h.duration})}
 for(const [id,s] of Object.entries(data.plan||{})){if(records[id]?.kind!=='objective'||!s||!Number.isInteger(s.stage)||s.stage<0||s.stage>=intervals.length||!Number.isFinite(s.due)||!Number.isFinite(s.last)||!Number.isFinite(new Date(s.due).getTime()))throw Error('Calendrier de révision invalide.');plan[id]={stage:s.stage,due:s.due,last:s.last,confidence:confidenceLevels.includes(s.confidence)?s.confidence:null}}
 return {records,favorites,history,plan};
}
const api={DAY,intervals,initial,schedule,entries,validateBackup};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Consolidation=api;
})(typeof window!=='undefined'?window:globalThis);
