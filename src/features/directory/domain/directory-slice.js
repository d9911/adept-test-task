import { createSlice, original } from '@reduxjs/toolkit';
import { sampleCompanies, sampleEmployees } from './sample-data.js';

const toTable = (rows) => ({ ids: rows.map((row) => row.id), byId: Object.fromEntries(rows.map((row) => [row.id, row])) });
const selectionOf = (ids) => Object.fromEntries(ids.map((id) => [id, true]));

export function createDirectory(language, total) {
  return {
    language,
    companies: toTable(sampleCompanies(language, total)),
    // Employees of a company appear here when the company is opened for the first time.
    employees: {},
    selectedCompanies: {},
    selectedEmployees: {},
    openId: null,
    lastAddedId: null,
    addedTotal: 0,
    isChanged: false,
    undo: null,
  };
}

/** The employees table belongs to the only selected company. */
function openSelected(state) {
  const selected = Object.keys(state.selectedCompanies);
  const openId = selected.length === 1 ? selected[0] : null;
  if (openId !== state.openId) state.selectedEmployees = {};
  state.openId = openId;
  if (openId && !state.employees[openId]) {
    state.employees[openId] = toTable(sampleEmployees(openId, state.companies.byId[openId].count, state.language));
  }
}

function toggle(selection, id) {
  if (selection[id]) delete selection[id];
  else selection[id] = true;
}

function withoutSelected(table, selection) {
  const ids = table.ids.filter((id) => !selection[id]);
  return { ids, byId: Object.fromEntries(ids.map((id) => [id, table.byId[id]])) };
}

function snapshot(state, count) {
  const { companies, employees, selectedCompanies, selectedEmployees, openId } = original(state);
  return { count, before: { companies, employees, selectedCompanies, selectedEmployees, openId } };
}

function markChanged(state) {
  state.isChanged = true;
  state.undo = null;
}

const directorySlice = createSlice({
  name: 'directory',
  initialState: () => createDirectory('en'),
  reducers: {
    /** Sample rows follow the language only until the visitor changes something. */
    languageChanged(state, { payload: language }) {
      if (state.isChanged || (language === 'ru') === (state.language === 'ru')) return state;
      const next = createDirectory(language, state.companies.ids.length);
      next.selectedCompanies = { ...state.selectedCompanies };
      openSelected(next);
      return next;
    },
    companyToggled(state, { payload: id }) {
      toggle(state.selectedCompanies, id);
      openSelected(state);
    },
    /** A click on a building: opens this company alone, a second click closes it. */
    companyOpened(state, { payload: id }) {
      state.selectedCompanies = state.openId === id ? {} : { [id]: true };
      openSelected(state);
    },
    allCompaniesToggled(state) {
      const { ids } = state.companies;
      state.selectedCompanies = Object.keys(state.selectedCompanies).length === ids.length ? {} : selectionOf(ids);
      openSelected(state);
    },
    companyEdited(state, { payload: { id, field, value } }) {
      state.companies.byId[id][field] = value;
      markChanged(state);
    },
    companyAdded(state, { payload: { name, address } }) {
      state.addedTotal += 1;
      const id = `new${state.addedTotal}`;
      state.companies.ids.unshift(id);
      state.companies.byId[id] = { id, name, address, count: 0 };
      state.employees[id] = toTable([]);
      state.lastAddedId = id;
      state.selectedCompanies = { [id]: true };
      openSelected(state);
      markChanged(state);
    },
    selectedCompaniesDeleted(state) {
      const { companies, employees, selectedCompanies } = original(state);
      const undo = snapshot(state, Object.keys(selectedCompanies).length);
      state.companies = withoutSelected(companies, selectedCompanies);
      state.employees = Object.fromEntries(Object.entries(employees).filter(([id]) => !selectedCompanies[id]));
      state.selectedCompanies = {};
      openSelected(state);
      markChanged(state);
      state.undo = undo;
    },
    employeeToggled(state, { payload: id }) {
      toggle(state.selectedEmployees, id);
    },
    allEmployeesToggled(state) {
      const { ids } = state.employees[state.openId];
      state.selectedEmployees = Object.keys(state.selectedEmployees).length === ids.length ? {} : selectionOf(ids);
    },
    employeeEdited(state, { payload: { id, field, value } }) {
      state.employees[state.openId].byId[id][field] = value;
      markChanged(state);
    },
    employeeAdded(state, { payload: { lastName, firstName, position } }) {
      state.addedTotal += 1;
      const id = `new${state.addedTotal}`;
      const table = state.employees[state.openId];
      table.ids.unshift(id);
      table.byId[id] = { id, lastName, firstName, position };
      state.companies.byId[state.openId].count = table.ids.length;
      markChanged(state);
    },
    selectedEmployeesDeleted(state) {
      const { employees, selectedEmployees, openId } = original(state);
      const undo = snapshot(state, Object.keys(selectedEmployees).length);
      const table = withoutSelected(employees[openId], selectedEmployees);
      state.employees[openId] = table;
      state.companies.byId[openId].count = table.ids.length;
      state.selectedEmployees = {};
      markChanged(state);
      state.undo = undo;
    },
    deletionUndone(state) {
      if (!state.undo) return;
      Object.assign(state, state.undo.before);
      state.undo = null;
    },
    undoExpired(state) {
      state.undo = null;
    },
  },
});

export const directoryActions = directorySlice.actions;
export const directoryReducer = directorySlice.reducer;
