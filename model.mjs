export const tasks = ['pack', 'sort', 'secure', 'sweep', 'take'];

export const taskLabels = {
  pack: { en: 'We brought suitable bags or reusable containers.', ar: 'أحضرنا أكياسًا أو حاويات مناسبة.' },
  sort: { en: 'We collected our own waste, separating sharp items safely.', ar: 'جمعنا مخلفاتنا وفصلنا الأشياء الحادة بأمان.' },
  secure: { en: 'Our containers are closed and secured for transport.', ar: 'أغلقنا الحاويات وثبّتناها للنقل.' },
  sweep: { en: 'We checked our seating area and the ground around it.', ar: 'راجعنا مكان الجلوس والأرض المحيطة به.' },
  take: { en: 'Our waste is loaded with us, or placed in a permitted facility.', ar: 'حمّلنا مخلفاتنا معنا، أو وضعناها في مرفق مسموح باستخدامه.' },
};

export const destinations = {
  undecided: { en: 'Not decided yet', ar: 'لم نحدد بعد' },
  home: { en: 'Take it home with us', ar: 'نأخذها معنا إلى البيت' },
  organiser: { en: "A collection point run by the site or event organiser (ask where it is)", ar: 'نقطة جمع يديرها منظم الموقع أو الفعالية (اسأل عن مكانها)' },
  bin: { en: 'A permitted public bin or waste facility', ar: 'حاوية عامة أو مرفق مخلفات مسموح باستخدامه' },
};

export const roles = {
  lead: { en: 'Trip lead', ar: 'قائد الرحلة' },
  driver: { en: 'Driver', ar: 'السائق' },
  host: { en: 'Camp host', ar: 'صاحب المخيم' },
  adult: { en: 'Another adult in the group', ar: 'شخص بالغ آخر من المجموعة' },
};

// Text saved by earlier versions is not a role id and is shown as it was typed.
export function roleLabel(lead, language = 'en') {
  const value = String(lead ?? '').trim();
  return Object.hasOwn(roles, value) ? roles[value][language] : value;
}

export function validatePlan(plan) {
  if (!Number.isInteger(Number(plan.people)) || Number(plan.people) < 1 || Number(plan.people) > 30) return 'people';
  if (!Number.isInteger(Number(plan.bags)) || Number(plan.bags) < 1 || Number(plan.bags) > 50) return 'bags';
  if (!String(plan.lead || '').trim()) return 'lead';
  if (plan.minutes !== undefined && (!Number.isInteger(Number(plan.minutes)) || Number(plan.minutes) < 5 || Number(plan.minutes) > 180)) return 'minutes';
  if (plan.destination !== undefined && !Object.hasOwn(destinations, plan.destination)) return 'destination';
  return null;
}

export function progress(checked = []) {
  const count = tasks.filter(id => checked.includes(id)).length;
  return { count, total: tasks.length, complete: count === tasks.length };
}

// Fixed rules, not AI: split the time before departure into four steps.
export function departureSteps(plan, language = 'en') {
  if (validatePlan(plan)) return [];
  const people = Number(plan.people), bags = Number(plan.bags), minutes = Number(plan.minutes ?? 10);
  const lead = roleLabel(plan.lead, language);
  const zones = Math.max(1, Math.min(people - 1, bags));
  const cuts = [Math.max(1, Math.round(minutes * 0.1)), Math.round(minutes * 0.6), Math.round(minutes * 0.8), minutes];
  const ar = language === 'ar';
  const where = destinations[plan.destination ?? 'undecided'][ar ? 'ar' : 'en'];
  const solo = people === 1;
  const text = [
    solo ? (ar ? `${lead}: جهّز الحاويات (${bags}).` : `${lead}: get the containers ready (${bags}).`)
      : zones === 1 ? (ar ? `${lead}: وزّع الحاويات (${bags}) على المجموعة.` : `${lead}: hand out the containers (${bags}).`)
      : (ar ? `${lead}: وزّع الحاويات (${bags}) وقسّم المكان إلى أجزاء (${zones}).` : `${lead}: hand out the containers (${bags}) and split the site into areas (${zones}).`),
    solo ? (ar ? 'اجمع المخلفات، وضع الأشياء الحادة منفصلة.' : 'Collect the waste; keep sharp items separate.')
      : (ar ? 'يشارك الجميع في جمع المخلفات، مع فصل الأشياء الحادة.' : 'Everyone helps collect; keep sharp items separate.'),
    ar ? 'أغلق الحاويات وثبّتها.' : 'Close and secure the containers.',
    ar ? `${lead}: راجع الأرض مرة أخيرة وتأكد أن المخلفات محمّلة أو موضوعة في المكان المختار. الوجهة: ${where}.`
       : `${lead}: walk the site once more and confirm the waste is loaded or placed where chosen. Destination: ${where}.`,
  ];
  let start = 0;
  return text.map((action, i) => { const step = { fromMinute: start, toMinute: cuts[i], action }; start = cuts[i]; return step; });
}

const disclaimer = 'Self-reported checklist only; not independently verified environmental impact.';

export function evidence(plan, checked, now = new Date().toISOString()) {
  return {
    prototype: 'Liwa Take Back', version: '0.3', recordedAt: now,
    summary: {
      group: `${plan.people} people, ${plan.bags} waste containers`,
      responsibleRole: roleLabel(plan.lead),
      wasteDestination: destinations[plan.destination ?? 'undecided'].en,
      checklist: `${progress(checked).count} of ${tasks.length} items checked`,
    },
    plan,
    suggestedDepartureSteps: departureSteps(plan),
    checklist: tasks.map(id => ({ id, label: taskLabels[id].en, checked: checked.includes(id) })),
    evidenceType: disclaimer,
  };
}

// Plain-text version of the same record, for someone who does not read JSON.
export function readableRecord(plan, checked, language = 'en', now = new Date().toISOString()) {
  const ar = language === 'ar';
  const lines = [
    ar ? 'خطة المغادرة — Liwa Take Back' : 'Departure plan — Liwa Take Back',
    `${ar ? 'وقت الإنشاء (UTC)' : 'Created (UTC)'}: ${now}`,
    `${ar ? 'أفراد المجموعة' : 'People'}: ${plan.people}`,
    `${ar ? 'الحاويات' : 'Waste containers'}: ${plan.bags}`,
    `${ar ? 'المسؤول عن المراجعة' : 'Responsible for the final check'}: ${roleLabel(plan.lead, language)}`,
    `${ar ? 'أين تذهب المخلفات' : 'Where the waste goes'}: ${destinations[plan.destination ?? 'undecided'][language]}`,
    '',
    ar ? 'خطوات مقترحة (بقواعد ثابتة، راجعوها):' : 'Suggested steps (fixed rules, please review):',
    ...departureSteps(plan, language).map(s => `- ${ar ? 'الدقيقة' : 'Minute'} ${s.fromMinute}–${s.toMinute}: ${s.action}`),
    '',
    ar ? 'قائمة المغادرة:' : 'Departure checklist:',
    ...tasks.map(id => `[${checked.includes(id) ? 'x' : ' '}] ${taskLabels[id][language]}`),
    '',
    ar ? 'إقرار ذاتي فقط؛ لا يثبت إزالة المخلفات أو أثرًا بيئيًا.' : disclaimer,
  ];
  return lines.join('\n') + '\n';
}
