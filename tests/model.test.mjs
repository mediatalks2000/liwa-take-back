import test from 'node:test';
import assert from 'node:assert/strict';
import { tasks, taskLabels, validatePlan, progress, departureSteps, evidence, readableRecord } from '../model.mjs';

const plan = { people: 5, bags: 3, lead: 'Driver', minutes: 10, destination: 'home' };

test('rejects values outside the limits', () => {
  assert.equal(validatePlan(plan), null);
  for (const people of [0, 31, 1.5, 'bad']) assert.equal(validatePlan({ ...plan, people }), 'people');
  for (const bags of [0, 51, 1.5]) assert.equal(validatePlan({ ...plan, bags }), 'bags');
  for (const minutes of [4, 181, 7.5]) assert.equal(validatePlan({ ...plan, minutes }), 'minutes');
  assert.equal(validatePlan({ ...plan, lead: ' ' }), 'lead');
  assert.equal(validatePlan({ ...plan, destination: 'desert' }), 'destination');
});

test('accepts a plan saved by version 0.1', () => {
  assert.equal(validatePlan({ people: 4, bags: 2, lead: 'Trip lead' }), null);
});

test('counts each checklist item once', () => {
  assert.deepEqual(progress(['pack', 'pack', 'unknown']), { count: 1, total: 5, complete: false });
  assert.equal(progress(tasks).complete, true);
});

test('departure steps cover the whole time without gaps', () => {
  for (let minutes = 5; minutes <= 180; minutes++) {
    const steps = departureSteps({ ...plan, minutes });
    assert.equal(steps[0].fromMinute, 0);
    assert.equal(steps.at(-1).toMinute, minutes);
    steps.forEach((s, i) => {
      assert.ok(s.toMinute > s.fromMinute);
      if (i) assert.equal(s.fromMinute, steps[i - 1].toMinute);
    });
  }
  assert.deepEqual(departureSteps({ ...plan, people: 0 }), []);
});

test('JSON record is understandable without the app', () => {
  const record = evidence(plan, ['pack'], '2026-12-14T00:00:00Z');
  assert.equal(record.summary.responsibleRole, 'Driver');
  assert.equal(record.summary.checklist, '1 of 5 items checked');
  assert.equal(record.checklist[0].label, taskLabels.pack.en);
  assert.match(record.evidenceType, /not independently verified/);
  assert.doesNotThrow(() => JSON.parse(JSON.stringify(record)));
});

test('readable record works in English and Arabic', () => {
  const en = readableRecord(plan, ['pack'], 'en');
  assert.match(en, /Responsible for the final check: Driver/);
  assert.match(en, /\[x\] We brought/);
  assert.match(en, /\[ \] Our waste is loaded/);
  assert.match(readableRecord(plan, [], 'ar'), /المسؤول عن المراجعة: Driver/);
});

test('steps stay sensible for one person and for more areas than containers', () => {
  assert.doesNotMatch(departureSteps({ ...plan, people: 1 })[0].action, /areas|hand out/);
  assert.doesNotMatch(departureSteps({ ...plan, people: 2 })[0].action, /areas/);
  assert.match(departureSteps(plan)[0].action, /areas \(3\)/);
});

test('the responsible role is written out in the chosen language', () => {
  const chosen = { ...plan, lead: 'driver' };
  assert.match(readableRecord(chosen, [], 'en'), /Responsible for the final check: Driver/);
  assert.match(readableRecord(chosen, [], 'ar'), /المسؤول عن المراجعة: السائق/);
  assert.match(departureSteps(chosen, 'ar')[0].action, /^السائق:/);
  assert.equal(evidence(chosen, []).summary.responsibleRole, 'Driver');
});
