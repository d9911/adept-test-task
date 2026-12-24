import { useState } from 'react';
import { useTranslation } from '../../../shared/translation.js';
import { AddDialog } from './AddDialog.jsx';
import { DataTable } from './DataTable.jsx';

export function Panel({ title, subtitle, addTitle, columns, emptyText, onAdd, onDelete, ...tableProps }) {
  const { t, number } = useTranslation();
  const [isAdding, setAdding] = useState(false);
  const chosen = Object.keys(tableProps.selected).length;

  return (
    <section className="panel" aria-label={title}>
      <header className="panel__head">
        <div className="panel__title">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <button type="button" className="button" disabled={chosen === 0} onClick={onDelete}>{t('delete')}{chosen > 0 && ` ${number(chosen)}`}</button>
        <button type="button" className="button button--main" onClick={() => setAdding(true)}>{t('add')}</button>
      </header>
      {tableProps.table.ids.length > 0 ? <DataTable label={title} columns={columns} {...tableProps} /> : <p className="panel__empty">{emptyText}</p>}
      {isAdding && <AddDialog title={addTitle} fields={columns.filter((column) => column.isEditable)} onAdd={onAdd} onClose={() => setAdding(false)} />}
    </section>
  );
}
