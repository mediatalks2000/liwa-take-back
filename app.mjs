import {tasks,destinations,roles,validatePlan,progress,departureSteps,evidence,readableRecord} from './model.mjs';
let language = 'en';
const $ = id => document.getElementById(id);
function translate() { document.documentElement.lang = language; document.body.dir = language === 'ar' ? 'rtl' : 'ltr'; document.querySelectorAll('[data-en]').forEach(el => {el.textContent = el.dataset[language];}); $('lang').textContent = language === 'en' ? 'العربية' : 'English'; for(const o of $('destination').options) o.textContent = destinations[o.value][language]; for(const o of $('lead').options) o.textContent = roles[o.value][language]; }
function msg(en, ar) {return language === 'ar' ? ar : en;}
function download(name, text, type='application/json') {const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

const key='tatweer-environment-v01';
function plan(){return {people:Number($('people').value), bags:Number($('bags').value),lead:$('lead').value,minutes:Number($('minutes').value),destination:$('destination').value};}
function checked(){return tasks.filter(id=>$(id).checked);}
function savedPlan(){try{const p=JSON.parse(localStorage.getItem(key)||'null')?.plan;return p&&!validatePlan(p)?p:null;}catch{return null;}}
// An unfinished edit must not overwrite the last valid plan.
function store(){try{localStorage.setItem(key,JSON.stringify({plan:validatePlan(plan())?savedPlan():plan(),checked:checked()}));return true;}catch{return false;}}
function showSteps(){$('steps').replaceChildren(...departureSteps(plan(),language).map(s=>{const li=document.createElement('li');li.textContent=msg(`Minute ${s.fromMinute}–${s.toMinute}: ${s.action}`,`الدقيقة ${s.fromMinute}–${s.toMinute}: ${s.action}`);return li;}));$('stepsHint').textContent=$('steps').children.length?'':msg('Enter your group size and containers to see the steps.','اكتب عدد الأفراد والحاويات لتظهر الخطوات.');}
function update(){showSteps();const p=progress(checked());$('progress').value=p.count;$('progressText').textContent=msg(`${p.count} of ${p.total} checked — self-reported.`,`${p.count} من ${p.total} مكتمل — إقرار ذاتي.`);}
$('destination').replaceChildren(...Object.keys(destinations).map(id=>new Option(destinations[id].en,id)));
$('lead').replaceChildren(...Object.keys(roles).map(id=>new Option(roles[id].en,id)));
try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved?.plan&&!validatePlan(saved.plan))for(const k of ['people','bags','lead','minutes','destination'])if(saved.plan[k]!==undefined&&(k!=='lead'||Object.hasOwn(roles,saved.plan[k])))$(k).value=saved.plan[k];for(const id of tasks)$(id).checked=Array.isArray(saved?.checked)&&saved.checked.includes(id);}catch{}
$('planForm').addEventListener('submit',e=>{e.preventDefault();if(validatePlan(plan())){$('planStatus').textContent=msg('Please enter valid values.','أدخل قيمًا صحيحة.');return;}$('planStatus').textContent=store()?msg('Plan saved on this device.','تم حفظ الخطة على هذا الجهاز.'):msg('Storage unavailable. Download your record instead.','الحفظ المحلي غير متاح. نزّل السجل بدلًا منه.');});
for(const id of tasks)$(id).addEventListener('change',()=>{update();if(!store())$('planStatus').textContent=msg('Storage unavailable; changes last only for this visit.','الحفظ غير متاح؛ التغييرات لهذه الزيارة فقط.');});
for(const k of ['people','bags','lead','minutes','destination'])$(k).addEventListener('input',showSteps);
$('exportText').addEventListener('click',()=>{if(validatePlan(plan())){$('exportStatus').textContent=msg('Complete a valid plan before downloading.','أكمل الخطة بقيم صحيحة قبل التنزيل.');return;}download('liwa-departure-plan.txt',readableRecord(plan(),checked(),language),'text/plain;charset=utf-8');$('exportStatus').textContent=msg('Readable plan generated. Self-report only.','تم إنشاء الخطة المقروءة. إقرار ذاتي فقط.');});
$('export').addEventListener('click',()=>{if(validatePlan(plan())){$('exportStatus').textContent=msg('Complete a valid plan before downloading.','أكمل الخطة بقيم صحيحة قبل التنزيل.');return;}download('liwa-take-back-record.json',JSON.stringify(evidence(plan(),checked()),null,2));$('exportStatus').textContent=msg('Record generated. Self-report only, not verified impact.','تم إنشاء السجل. إقرار ذاتي، وليس أثرًا مُتحققًا منه.');});
$('reset').addEventListener('click',()=>{$('planForm').reset();tasks.forEach(id=>$(id).checked=false);try{localStorage.removeItem(key);}catch{}$('planStatus').textContent='';$('exportStatus').textContent='';translate();update();});
$('lang').addEventListener('click',()=>{language=language==='en'?'ar':'en';translate();update();$('planStatus').textContent='';$('exportStatus').textContent='';});translate();update();
