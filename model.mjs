export const tasks = ['pack', 'sort', 'secure', 'sweep', 'take'];
export function validatePlan(plan) {
  if (!Number.isInteger(Number(plan.people)) || Number(plan.people) < 1 || Number(plan.people) > 30) return 'people';
  if (!Number.isInteger(Number(plan.bags)) || Number(plan.bags) < 1 || Number(plan.bags) > 50) return 'bags';
  if (!String(plan.lead || '').trim()) return 'lead';
  return null;
}
export function progress(checked = []) {
  const count = tasks.filter(id => checked.includes(id)).length;
  return { count, total: tasks.length, complete: count === tasks.length };
}
export function evidence(plan, checked, now = new Date().toISOString()) {
  return { prototype: 'Liwa Take Back', version: '0.1', recordedAt: now, plan,
    checklist: tasks.map(id => ({id, checked: checked.includes(id)})),
    evidenceType: 'Self-reported checklist only; not independently verified environmental impact.' };
}
