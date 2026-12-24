import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from '../../../shared/translation.js';
import { directoryActions as actions } from '../domain/directory-slice.js';
import { Panel } from './Panel.jsx';
import './directory.css';

const UNDO_MS = 8000;
const COMPANY_COLUMNS = [
  { field: 'name', label: 'name', isEditable: true },
  { field: 'count', label: 'people', isEditable: false },
  { field: 'address', label: 'address', isEditable: true },
];
const EMPLOYEE_COLUMNS = [
  { field: 'lastName', label: 'lastName', isEditable: true },
  { field: 'firstName', label: 'firstName', isEditable: true },
  { field: 'position', label: 'position', isEditable: true },
];

function UndoToast({ count, onUndo, onExpire }) {
  const { t, number } = useTranslation();
  useEffect(() => {
    const timer = setTimeout(onExpire, UNDO_MS);
    return () => clearTimeout(timer);
  }, [onExpire]);
  return (
    <div className="toast">
      <span>{t('deleted')}: {number(count)}</span>
      <button type="button" onClick={onUndo}>{t('undo')}</button>
    </div>
  );
}

export function Directory() {
  const { t, number } = useTranslation();
  const dispatch = useDispatch();
  const { companies, employees, selectedCompanies, selectedEmployees, openId, undo } = useSelector((state) => state.directory);
  const chosen = Object.keys(selectedCompanies).length;

  return (
    <div className="directory">
      <Panel
        className="table-box--companies"
        title={t('companies')}
        subtitle={number(companies.ids.length)}
        addTitle={t('newCompany')}
        columns={COMPANY_COLUMNS}
        emptyText={t('noCompanies')}
        table={companies}
        selected={selectedCompanies}
        focusId={openId}
        onToggle={(id) => dispatch(actions.companyToggled(id))}
        onToggleAll={() => dispatch(actions.allCompaniesToggled())}
        onEdit={(edit) => dispatch(actions.companyEdited(edit))}
        onAdd={(company) => dispatch(actions.companyAdded(company))}
        onDelete={() => dispatch(actions.selectedCompaniesDeleted())}
      />
      {openId ? (
        <Panel
          key={openId}
          className="table-box--employees"
          title={t('employees')}
          subtitle={companies.byId[openId].name}
          addTitle={t('newEmployee')}
          columns={EMPLOYEE_COLUMNS}
          emptyText={t('noEmployees')}
          table={employees[openId]}
          selected={selectedEmployees}
          onToggle={(id) => dispatch(actions.employeeToggled(id))}
          onToggleAll={() => dispatch(actions.allEmployeesToggled())}
          onEdit={(edit) => dispatch(actions.employeeEdited(edit))}
          onAdd={(employee) => dispatch(actions.employeeAdded(employee))}
          onDelete={() => dispatch(actions.selectedEmployeesDeleted())}
        />
      ) : (
        <p className="directory__hint">{chosen > 1 ? `${t('selected')}: ${number(chosen)}. ${t('manyHint')}` : t('hint')}</p>
      )}
      <div role="status">
        {undo && <UndoToast key={undo.count} count={undo.count} onUndo={() => dispatch(actions.deletionUndone())} onExpire={() => dispatch(actions.undoExpired())} />}
      </div>
    </div>
  );
}
