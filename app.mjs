import {tasks,validatePlan,progress,evidence} from './model.mjs';
let language = 'en';
const $ = id => document.getElementById(id);
function translate() { document.documentElement.lang = language; document.body.dir = language === 'ar' ? 'rtl' : 'ltr'; document.querySelectorAll('[data-en]').forEach(el => {el.textContent = el.dataset[language];}); $('lang').textContent = language === 'en' ? 'العربية' : 'English'; }
function msg(en, ar) {return language === 'ar' ? ar : en;}
function download(name, text, type='application/json') {const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

const key='tatweer-environment-v01';
function plan(){return {people:Number($('people').value), bags:Number($('bags').value),lead:$('lead').value.trim()};}
function checked(){return tasks.filter(id=>$(id).checked);}
function store(){try{localStorage.setItem(key,JSON.stringify({plan:plan(),checked:checked()}));return true;}catch{return false;}}
function update(){const p=progress(checked());$('progress').value=p.count;$('progressText').textContent=msg(`${p.count} of ${p.total} checked — self-reported.`,`${p.count} من ${p.total} مكتمل — إقرار ذاتي.`);}
try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved?.plan&&!validatePlan(saved.plan)){for(const k of ['people','bags','lead'])$(k).value=saved.plan[k];for(const id of tasks)$(id).checked=Array.isArray(saved.checked)&&saved.checked.includes(id);}}catch{}
$('planForm').addEventListener('submit',e=>{e.preventDefault();if(validatePlan(plan())){$('planStatus').textContent=msg('Please enter valid values and a lead role.','أدخل قيمًا صحيحة ودور المسؤول.');return;}$('planStatus').textContent=store()?msg('Plan saved on this device.','تم حفظ الخطة على هذا الجهاز.'):msg('Storage unavailable. Download your record instead.','الحفظ المحلي غير متاح. نزّل السجل بدلًا منه.');});
for(const id of tasks)$(id).addEventListener('change',()=>{update();if(!store())$('planStatus').textContent=msg('Storage unavailable; changes last only for this visit.','الحفظ غير متاح؛ التغييرات لهذه الزيارة فقط.');});
$('export').addEventListener('click',()=>{if(validatePlan(plan())){$('exportStatus').textContent=msg('Complete a valid plan before downloading.','أكمل الخطة بقيم صحيحة قبل التنزيل.');return;}download('liwa-take-back-record.json',JSON.stringify(evidence(plan(),checked()),null,2));$('exportStatus').textContent=msg('Record generated. Self-report only, not verified impact.','تم إنشاء السجل. إقرار ذاتي، وليس أثرًا مُتحققًا منه.');});
$('reset').addEventListener('click',()=>{$('planForm').reset();tasks.forEach(id=>$(id).checked=false);try{localStorage.removeItem(key);}catch{}$('planStatus').textContent='';$('exportStatus').textContent='';update();});
$('lang').addEventListener('click',()=>{language=language==='en'?'ar':'en';translate();update();$('planStatus').textContent='';$('exportStatus').textContent='';});translate();update();
