import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createDirectory, directoryActions as act, directoryReducer } from './directory-slice.js';
import { COMPANY_TOTAL, CROWD, CROWDED_COMPANY, sampleCompanies } from './sample-data.js';

const run = (state, ...actions) => actions.reduce(directoryReducer, state);
const start = () => createDirectory('en', 20);

test('sample data has 10 000 different names in both languages', () => {
  for (const language of ['en', 'ru']) {
    assert.equal(new Set(sampleCompanies(language).map((company) => company.name)).size, COMPANY_TOTAL);
  }
});

test('one selected company opens its employees, two or none hide them', () => {
  let state = run(start(), act.companyToggled('c1'));
  assert.equal(state.openId, 'c1');
  assert.equal(state.employees.c1.ids.length, state.companies.byId.c1.count);
  state = run(state, act.companyToggled('c3'));
  assert.equal(state.openId, null);
  state = run(state, act.companyToggled('c1'), act.companyToggled('c3'));
  assert.equal(state.openId, null);
});

test('the crowded company opens with all its people', () => {
  const id = `c${CROWDED_COMPANY}`;
  assert.equal(run(start(), act.companyOpened(id)).employees[id].ids.length, CROWD);
});

test('the counter follows added and deleted employees', () => {
  let state = run(start(), act.companyOpened('c1'));
  const before = state.companies.byId.c1.count;
  state = run(state, act.employeeAdded({ lastName: 'A', firstName: 'B', position: 'C' }));
  assert.equal(state.companies.byId.c1.count, before + 1);
  const [first, second, third] = state.employees.c1.ids;
  state = run(state, act.employeeToggled(first), act.employeeToggled(second), act.employeeToggled(third), act.selectedEmployeesDeleted());
  assert.equal(state.companies.byId.c1.count, before - 2);
  assert.equal(state.employees.c1.ids.length, before - 2);
});

test('several companies are deleted together and come back after undo', () => {
  const chosen = run(start(), act.companyToggled('c4'), act.companyToggled('c5'));
  const deleted = run(chosen, act.selectedCompaniesDeleted());
  assert.equal(deleted.companies.ids.length, 18);
  assert.equal(deleted.undo.count, 2);
  const restored = run(deleted, act.deletionUndone());
  assert.deepEqual(restored.companies, chosen.companies);
  assert.deepEqual(restored.selectedCompanies, { c4: true, c5: true });
});

test('select all selects every row, then clears the selection', () => {
  const all = run(start(), act.allCompaniesToggled());
  assert.equal(Object.keys(all.selectedCompanies).length, 20);
  assert.deepEqual(run(all, act.allCompaniesToggled()).selectedCompanies, {});
});

test('a later edit is not lost to an old undo', () => {
  const state = run(start(), act.companyToggled('c4'), act.selectedCompaniesDeleted(), act.companyEdited({ id: 'c1', field: 'name', value: 'New' }), act.deletionUndone());
  assert.equal(state.companies.byId.c1.name, 'New');
  assert.equal(state.companies.ids.length, 19);
});

test('sample rows change the language only before the first edit', () => {
  const opened = run(start(), act.companyOpened('c1'));
  const russian = run(opened, act.languageChanged('ru'));
  assert.notEqual(russian.companies.byId.c1.name, opened.companies.byId.c1.name);
  assert.equal(russian.openId, 'c1');
  const edited = run(opened, act.companyEdited({ id: 'c1', field: 'name', value: 'Mine' }), act.languageChanged('ru'));
  assert.equal(edited.companies.byId.c1.name, 'Mine');
});
